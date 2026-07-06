'use server';
/**
 * @fileOverview EvuroInsight — analyzeSpectralScan
 * Production 128-band NIR Spectral Inference + Gemini analysis via Genkit.
 * Optimized for root-level Nutrition & Health schema alignment.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SubscriptionTierSchema = z.enum(["free", "insight", "clinic"]);

// Zod Schema to guarantee correct data types for the visual pie-chart and facts
const NutritionSchema = z.object({
  dietarySummary: z.string()
    .describe("Summary of requirements (e.g., 'Requires high-protein diet')"),
  macroPercentages: z.object({
    protein: z.number().min(0).max(100),
    fat: z.number().min(0).max(100),
    carbs: z.number().min(0).max(100),
  }).describe("Must sum to exactly 100"),
  dailyCaloriesTarget: z.number().describe("Kcal target"),
  restrictedIngredients: z.array(z.string()).describe("Ingredients to avoid"),
});

// Full flat schema including UI status and metadata
export const HealthInsightSchema = NutritionSchema.extend({
  id: z.string().describe("Unique insight ID"),
  scanId: z.string().describe("Parent scan ID"),
  overallStatus: z.enum(["HEALTHY", "MONITOR", "URGENT"])
    .describe("General status based on the scan"),
  summary: z.string()
    .describe("A reassuring, easy-to-understand summary for the pet owner"),
  recommendations: z.array(z.string()).max(3)
    .describe("Actionable advice for the pet owner"),
  wellnessScore: z.number().min(0).max(100).describe("Overall wellness score."),
  confidence: z.number().min(0).max(1).describe("Analysis confidence score"),
  generatedAt: z.string().describe("ISO timestamp"),
  
  // Telemetry markers
  hydration: z.object({
    status: z.string(),
    score: z.number(),
    waterPct: z.number(),
    trend: z.string(),
  }).nullable(),
  digestion: z.object({
    status: z.string(),
    score: z.number(),
    bileAcidPct: z.number(),
    transitScore: z.number(),
  }).nullable(),
});

export type HealthInsight = z.infer<typeof HealthInsightSchema>;

const AnalyzeSpectralScanInputSchema = z.object({
  petName: z.string(),
  breed: z.string(),
  ageYears: z.number(),
  tier: SubscriptionTierSchema,
  spectralMatrix: z.array(z.number()).describe("128-band NIR"),
  scanId: z.string().optional(),
});
export type AnalyzeSpectralScanInput = z.infer<typeof AnalyzeSpectralScanInputSchema>;

/**
 * Standard Normal Variate (SNV) Inference Engine
 * Extracts clinical markers from raw 128-band absorbance data.
 */
function runSpectralInference(spectral: number[]) {
  if (spectral.length !== 128) return { hydration: 0.8, digestion: 0.7, protein: 40, fat: 25 };
  
  const mean = spectral.reduce((a, b) => a + b, 0) / 128;
  const std = Math.sqrt(spectral.reduce((a, b) => a + (b - mean) ** 2, 0) / 128) || 1;
  const snv = spectral.map(v => (v - mean) / std);

  // Band Mapping: 54/90 (Water), 108 (Protein), 72 (Fat), 18 (Bile)
  const hydration = Math.max(0, Math.min(1, (snv[54] + snv[90] + 4) / 8));
  const digestion = Math.max(0, Math.min(1, (snv[18] + 2) / 4));
  const proteinIndex = Math.max(0, Math.min(100, Math.abs(snv[108]) * 50));
  const fatIndex = Math.max(0, Math.min(100, Math.abs(snv[72]) * 30));
  
  return { hydration, digestion, proteinIndex, fatIndex };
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
  output: { schema: HealthInsightSchema.omit({ id: true, scanId: true, generatedAt: true }) },
  prompt: `You are ScooperInsight, an AI veterinary wellness assistant analyzing 128-band NIR pet scan data.

## Pet Context
Name: {{petName}} ({{breed}}, {{ageYears}} yrs old)
Tier: {{tier}}

## Inferred Spectral Metrics
Hydration Score: {{spectral.hydration}}
Digestion Score: {{spectral.digestion}}
Protein Index: {{spectral.proteinIndex}}
Fat Index: {{spectral.fatIndex}}

## Goal
Determine dietary recommendations and macro-nutrient distribution (protein, fat, and carbs) as percentages. 
They must sum up to exactly 100.

## Output Requirements
- overallStatus: Map metrics to HEALTHY, MONITOR, or URGENT.
- summary: Reassuring summary for the owner.
- recommendations: Max 3 actionable items.
- macroPercentages: Must sum to exactly 100.
- wellnessScore: Synthesize all markers into a 0-100 score.
- hydration: Calculate based on hydration score.
- digestion: Calculate based on digestion score.`,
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
      id: `insight_${Date.now()}`,
      scanId: input.scanId || `scan_${Date.now()}`,
      generatedAt: new Date().toISOString(),
    };
  }
);

export async function analyzeSpectralScan(input: AnalyzeSpectralScanInput): Promise<HealthInsight> {
  return analyzeSpectralScanFlow(input);
}
