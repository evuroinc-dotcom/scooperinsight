'use server';
/**
 * @fileOverview EvuroInsight — analyzeSpectralScan
 * NIR Spectral Inference + Gemini analysis via Genkit.
 * 
 * - analyzeSpectralScan - Function to process raw 128-band NIR data.
 * - AnalyzeSpectralScanInput - Input schema.
 * - AnalyzeSpectralScanOutput - Returns structured health insights.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// --- Types & Schemas ---

const SubscriptionTierSchema = z.enum(["free", "insight", "clinic"]);
export type SubscriptionTier = z.infer<typeof SubscriptionTierSchema>;

const AnalyzeSpectralScanInputSchema = z.object({
  userId: z.string(),
  petId: z.string(),
  petName: z.string(),
  breed: z.string(),
  ageYears: z.number(),
  tier: SubscriptionTierSchema,
  spectralMatrix: z.array(z.number()).describe("128-band NIR, 700–2500nm"),
  modelVersion: z.string().optional(),
});
export type AnalyzeSpectralScanInput = z.infer<typeof AnalyzeSpectralScanInputSchema>;

export const HealthInsightSchema = z.object({
  headline: z.string().describe("One sentence summary for the pet owner."),
  hydrationNarrative: z.string().describe("1–2 sentences on hydration status."),
  digestionNarrative: z.string().describe("1–2 sentences on digestive function."),
  nutrientNarrative: z.string().optional().describe("Nutrient absorption pattern (Clinic tier)."),
  actionItems: z.array(z.string()).max(3).describe("Actionable recommendations."),
  vetRecommended: z.boolean().describe("True if flags suggest a vet visit."),
  wellnessScore: z.number().min(0).max(100).describe("Overall wellness score."),
  confidence: z.enum(["high", "moderate", "low"]),
});
export type HealthInsight = z.infer<typeof HealthInsightSchema>;

// --- Spectral Inference Logic ---

function runSpectralInference(spectral: number[], modelVersion: string = "1.2.0") {
  if (spectral.length !== 128) {
    throw new Error(`Invalid spectral matrix: expected 128 bands, got ${spectral.length}`);
  }

  // SNV scatter correction
  const mean = spectral.reduce((a, b) => a + b, 0) / 128;
  const std = Math.sqrt(spectral.reduce((a, b) => a + (b - mean) ** 2, 0) / 128) || 1;
  const snv = spectral.map(v => (v - mean) / std);

  // Band extraction
  const waterBand = (snv[54] + snv[90]) / 2;
  const fatBand = snv[72];
  const proteinBand = snv[108];
  const fiberBand = snv[118];
  const bileAcidBand = snv[18];
  const bloodBand = snv[6];

  // Scoring
  const rawWater = Math.max(0, Math.min(1, (waterBand + 2) / 4));
  const waterPct = +(55 + rawWater * 30).toFixed(1);
  
  const bileAcidPct = +Math.max(0, Math.min(8, (bileAcidBand + 1) * 4)).toFixed(2);
  const transitScore = +Math.max(0, Math.min(1, (snv[36] + 1) / 2)).toFixed(3);
  const digScore = +((bileAcidPct / 8 * 0.5) + (transitScore * 0.5)).toFixed(3);

  // Flags
  const flagReasons: string[] = [];
  if (rawWater < 0.35) flagReasons.push("low_hydration");
  if (digScore < 0.30) flagReasons.push("digestion_flag");
  if (bileAcidPct > 6.5) flagReasons.push("elevated_bile_acids");
  if (bloodBand > 1.2) flagReasons.push("occult_blood_proxy_elevated");

  return {
    hydration: { score: rawWater, waterPct, status: rawWater > 0.65 ? "optimal" : "monitor" },
    digestion: { score: digScore, bileAcidPct, status: digScore > 0.6 ? "well" : "irregular" },
    nutrients: {
      protein: +Math.max(0, Math.min(50, Math.abs(proteinBand) * 15)).toFixed(1),
      fat: +Math.max(0, Math.min(30, Math.abs(fatBand) * 10)).toFixed(1),
    },
    flagged: flagReasons.length > 0,
    flagReasons,
    confidence: modelVersion.startsWith("1.") ? 0.87 : 0.79,
  };
}

// --- Genkit Flow Definition ---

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
Analyzing a dog's NIR scan results:

## Pet
Name: {{petName}} ({{breed}}, {{ageYears}} yrs old)
Tier: {{tier}}

## Metrics
Hydration Score: {{spectral.hydration.score}} ({{spectral.hydration.waterPct}}% moisture)
Digestion Score: {{spectral.digestion.score}}
Bile Acid Proxy: {{spectral.digestion.bileAcidPct}}%
{{#if spectral.flagged}}⚠ Flags: {{#each spectral.flagReasons}}{{this}}{{#unless @last}}, {{/unless}}{{/each}}{{/if}}

{{#if (eq tier "clinic")}}
Nutrient Patterns: Protein {{spectral.nutrients.protein}}%, Lipid {{spectral.nutrients.fat}}%
{{/if}}

Respond with structured analysis for the owner. Be professional, reassuring, and non-diagnostic.`,
});

export const analyzeSpectralScanFlow = ai.defineFlow(
  {
    name: 'analyzeSpectralScanFlow',
    inputSchema: AnalyzeSpectralScanInputSchema,
    outputSchema: HealthInsightSchema,
  },
  async (input) => {
    const spectral = runSpectralInference(input.spectralMatrix, input.modelVersion);
    
    const { output } = await analyzeSpectralScanPrompt({
      spectral,
      petName: input.petName,
      breed: input.breed,
      ageYears: input.ageYears,
      tier: input.tier,
    });

    return output!;
  }
);

export async function analyzeSpectralScan(input: AnalyzeSpectralScanInput): Promise<HealthInsight> {
  return analyzeSpectralScanFlow(input);
}
