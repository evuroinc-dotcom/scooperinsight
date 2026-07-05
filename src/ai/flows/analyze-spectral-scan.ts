'use server';
/**
 * @fileOverview EvuroInsight — analyzeSpectralScan
 * Production 128-band NIR Spectral Inference + Gemini analysis via Genkit.
 * Includes Nutritional Intelligence Schema for macro-nutrient blueprints.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SubscriptionTierSchema = z.enum(["free", "insight", "clinic"]);

const NutritionInsightSchema = z.object({
  dietarySummary: z.string()
    .describe("An executive summary of the pet's nutritional requirements based on the scan (e.g., 'Requires high-protein, low-fat weight management diet')."),
  
  macroPercentages: z.object({
    protein: z.number().min(0).max(100).describe("Target percentage of daily protein intake (e.g., 40)"),
    fat: z.number().min(0).max(100).describe("Target percentage of daily fat intake (e.g., 25)"),
    carbs: z.number().min(0).max(100).describe("Target percentage of daily carbohydrates (e.g., 35)"),
  }).describe("Percentages for the pie chart. The model must ensure these values sum up to exactly 100."),

  nutritionFactsSummary: z.object({
    dailyCaloriesTarget: z.number().describe("Recommended daily caloric intake in kcal"),
    restrictedIngredients: z.array(z.string()).describe("Ingredients or allergens to avoid based on findings"),
    keyVitaminsAndMinerals: z.array(z.string()).describe("Crucial micronutrients to prioritize (e.g., Omega-3, Glucosamine)"),
  })
});

export const HealthInsightSchema = z.object({
  overallStatus: z.enum(["HEALTHY", "MONITOR", "URGENT"])
    .describe("General status based on the scan"),
  summary: z.string()
    .describe("A reassuring, easy-to-understand summary for the pet owner"),
  recommendations: z.array(z.string()).max(3)
    .describe("Actionable advice for the pet owner"),
  wellnessScore: z.number().min(0).max(100).describe("Overall wellness score."),
  nutrition: NutritionInsightSchema.optional(),
  // Metadata for clinical display
  hydration: z.object({
    status: z.string(),
    score: n.number(),
    waterPct: z.number(),
  }).optional(),
  digestion: z.object({
    status: z.string(),
    score: z.number(),
    bileAcidPct: z.number(),
  }).optional(),
  nutrients: z.object({
    protein: z.number(),
    fat: z.number(),
  }).optional(),
});
export type HealthInsight = z.infer<typeof HealthInsightSchema>;

const AnalyzeSpectralScanInputSchema = z.object({
  petName: z.string(),
  breed: z.string(),
  ageYears: z.number(),
  tier: SubscriptionTierSchema,
  spectralMatrix: z.array(z.number()).describe("128-band NIR, 700–2500nm"),
  modelVersion: z.string().optional(),
});
export type AnalyzeSpectralScanInput = z.infer<typeof AnalyzeSpectralScanInputSchema>;

function runSpectralInference(spectral: number[]) {
  if (spectral.length !== 128) {
    throw new Error(`Invalid spectral matrix: expected 128 bands, got ${spectral.length}`);
  }

  const mean = spectral.reduce((a, b) => a + b, 0) / 128;
  const std = Math.sqrt(spectral.reduce((a, b) => a + (b - mean) ** 2, 0) / 128) || 1;
  const snv = spectral.map(v => (v - mean) / std);

  const waterBand = (snv[54] + snv[90]) / 2;
  const fatBand = snv[72];
  const proteinBand = snv[108];
  const bileAcidBand = snv[18];

  const rawWater = Math.max(0, Math.min(1, (waterBand + 2) / 4));
  const waterPct = +(55 + rawWater * 30).toFixed(1);
  
  const bileAcidPct = +Math.max(0, Math.min(8, (bileAcidBand + 1) * 4)).toFixed(2);
  const transitScore = +Math.max(0, Math.min(1, (snv[36] + 1) / 2)).toFixed(3);
  const digScore = +((bileAcidPct / 8 * 0.5) + (transitScore * 0.5)).toFixed(3);

  return {
    hydration: { score: rawWater, waterPct, status: rawWater > 0.65 ? "optimal" : "monitor" },
    digestion: { score: digScore, bileAcidPct, status: digScore > 0.6 ? "well" : "irregular" },
    nutrients: {
      protein: +Math.max(0, Math.min(50, Math.abs(proteinBand) * 15)).toFixed(1),
      fat: +Math.max(0, Math.min(30, Math.abs(fatBand) * 10)).toFixed(1),
    },
  };
}

const analyzeSpectralScanPrompt = ai.definePrompt({
  name: 'analyzeSpectralScanPrompt',
  input: { schema: z.object({
    spectral: z.any(),
    petName: z.string(),
    breed: z.string(),
    ageYears: z.number(),
    tier: SubscriptionTierSchema,
  })},
  output: { schema: HealthInsightSchema },
  prompt: `You are ScooperInsight, an AI veterinary wellness assistant.
Analyzing a dog's NIR scan results to generate health and nutritional insights.

## Pet
Name: {{petName}} ({{breed}}, {{ageYears}} yrs old)
Tier: {{tier}}

## Metrics
Hydration Score: {{spectral.hydration.score}} ({{spectral.hydration.waterPct}}% moisture)
Digestion Score: {{spectral.digestion.score}}
Bile Acid Proxy: {{spectral.digestion.bileAcidPct}}%
Estimated Protein Index: {{spectral.nutrients.protein}}
Estimated Fat Index: {{spectral.nutrients.fat}}

## Requirements
- Map metrics to HEALTHY, MONITOR, or URGENT status.
- Provide a summary and max 3 actionable recommendations.
- Generate a 'nutrition' object with dietary summaries and macro percentages (must sum to exactly 100%).
- Recommend daily calories and key supplements based on the findings.`,
});

export const analyzeSpectralScanFlow = ai.defineFlow(
  {
    name: 'analyzeSpectralScanFlow',
    inputSchema: AnalyzeSpectralScanInputSchema,
    outputSchema: HealthInsightSchema,
  },
  async (input) => {
    const spectral = runSpectralInference(input.spectralMatrix);
    
    const { output } = await analyzeSpectralScanPrompt({
      spectral,
      petName: input.petName,
      breed: input.breed,
      ageYears: input.ageYears,
      tier: input.tier,
    });

    return {
      ...output!,
      hydration: spectral.hydration,
      digestion: spectral.digestion,
      nutrients: spectral.nutrients,
    };
  }
);

export async function analyzeSpectralScan(input: AnalyzeSpectralScanInput): Promise<HealthInsight> {
  return analyzeSpectralScanFlow(input);
}
