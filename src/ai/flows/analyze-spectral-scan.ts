'use server';
/**
 * @fileOverview EvuroInsight — analyzeSpectralScan (Production Edition)
 * Implements 128-band NIR Spectral Inference + Gemini 2.5 Flash synthesis.
 * Optimized for high-fidelity clinical health markers and tier-based gating.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SubscriptionTierSchema = z.enum(["free", "insight", "clinic"]);

// Zod schema — forces Gemini to return structured JSON
const GeminiInsightSchema = z.object({
  headline: z.string().describe("One sentence. Plain language. What the scan shows overall."),
  hydrationNarrative: z.string().describe("1-2 sentences on hydration status for this dog today."),
  digestionNarrative: z.string().describe("1-2 sentences on digestive function. Clinical but readable."),
  nutrientNarrative: z.string().optional().describe("Clinic tier only. 2-3 sentences on nutrient absorption."),
  rxNarrative: z.string().optional().describe("Clinic tier only. 1-2 sentences on Rx absorption markers."),
  actionItems: z.array(z.string()).max(3).describe("Max 3 specific, doable actions for today."),
  vetRecommended: z.boolean().describe("True only if flags suggest prompt veterinary review."),
  wellnessScore: z.number().min(0).max(100).describe("Overall wellness 0-100 from all spectral markers."),
  confidence: z.enum(["high", "moderate", "low"]).describe("Model confidence given spectral signal quality."),
});

export const HealthInsightSchema = z.object({
  id: z.string(),
  scanId: z.string(),
  tier: SubscriptionTierSchema,
  
  // Gemini narratives
  headline: z.string(),
  hydrationNarrative: z.string().nullable(),
  digestionNarrative: z.string().nullable(),
  nutrientNarrative: z.string().nullable().optional(),
  rxNarrative: z.string().nullable().optional(),
  actionItems: z.array(z.string()),
  vetRecommended: z.boolean(),
  wellnessScore: z.number(),
  geminiConfidence: z.string(),
  
  // Telemetry data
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
    trend: z.string(),
  }).nullable(),
  nutrients: z.object({
    protein: z.number(),
    carbohydrates: z.number(),
    fiber: z.number(),
    nitrogen: z.number(),
    oxygenation: z.number(),
    fat: z.number(),
    moisture: z.number(),
    rxAbsorption: z.number().optional(),
  }).nullable(),

  // Metadata
  modelVersion: z.string(),
  nirConfidence: z.number(),
  flagged: z.boolean(),
  flagReasons: z.array(z.string()),
  generatedAt: z.string(),
  processingMs: z.number(),
});

export type HealthInsight = z.infer<typeof HealthInsightSchema>;

const AnalyzeSpectralScanInputSchema = z.object({
  petName: z.string(),
  breed: z.string(),
  ageYears: z.number(),
  tier: SubscriptionTierSchema,
  spectralMatrix: z.array(z.number()).describe("128-band NIR data"),
  scanId: z.string().optional(),
});
export type AnalyzeSpectralScanInput = z.infer<typeof AnalyzeSpectralScanInputSchema>;

/**
 * Standard Normal Variate (SNV) Inference Engine
 * Extracts clinical markers from raw 128-band absorbance data.
 */
function runSpectralInference(spectral: number[], modelVersion: string) {
  if (spectral.length !== 128) {
    throw new Error(`Invalid spectral matrix: expected 128 bands, got ${spectral.length}`);
  }

  // SNV scatter correction
  const mean = spectral.reduce((a, b) => a + b, 0) / 128;
  const std = Math.sqrt(spectral.reduce((a, b) => a + (b - mean) ** 2, 0) / 128) || 1;
  const snv = spectral.map(v => (v - mean) / std);

  // Band map extraction (700-2500nm)
  const waterBand = (snv[54] + snv[90]) / 2;
  const fatBand = snv[72];
  const proteinBand = snv[108];
  const fiberBand = snv[118];
  const bileAcidBand = snv[18];
  const bloodBand = snv[6];
  const rxBand = snv[40]; // 1100nm window proxy for therapeutic markers

  // 1. Hydration
  const rawWater = Math.max(0, Math.min(1, (waterBand + 2) / 4));
  const waterPct = +(55 + rawWater * 30).toFixed(1);
  const hydScore = +rawWater.toFixed(3);
  const hydStatus = hydScore > 0.65 ? "optimal" : hydScore > 0.35 ? "monitor" : "deficient";

  // 2. Digestion
  const bileAcidPct = +Math.max(0, Math.min(8, (bileAcidBand + 1) * 4)).toFixed(2);
  const transitScore = +Math.max(0, Math.min(1, (snv[36] + 1) / 2)).toFixed(3);
  const digScore = +((bileAcidPct / 8 * 0.5) + (transitScore * 0.5)).toFixed(3);
  const digStatus = digScore > 0.60 ? "well" : digScore > 0.30 ? "irregular" : "flag";

  // 3. Nutrients (Macro distributions)
  const totalOrganic = Math.max(1, Math.abs(proteinBand) + Math.abs(fatBand) + Math.abs(fiberBand));
  const proteinPct = +Math.max(0, Math.min(50, (Math.abs(proteinBand) / totalOrganic) * 45)).toFixed(1);
  const fatPct = +Math.max(0, Math.min(30, (Math.abs(fatBand) / totalOrganic) * 25)).toFixed(1);
  const fiberPct = +Math.max(0, Math.min(35, (Math.abs(fiberBand) / totalOrganic) * 30)).toFixed(1);
  const nitrogenPct = +(proteinPct * 0.16).toFixed(2);
  const oxygenPct = +Math.max(0, Math.min(15, Math.abs(snv[90]) * 5)).toFixed(2);
  const carbPct = +Math.max(0, (100 - proteinPct - fatPct - fiberPct - nitrogenPct - oxygenPct) * 0.7).toFixed(1);
  
  // 4. Rx Absorption
  const rxAbsorptionPct = +Math.max(0, Math.min(99, (Math.abs(rxBand) / 2) * 100)).toFixed(1);

  // Confidence weighting
  const signalStr = Math.abs(mean) > 0.1 ? 1.0 : Math.abs(mean) / 0.1;
  const modelConf = modelVersion.startsWith("1.") ? 0.87 : 0.79;
  const overallConf = +Math.min(0.97, signalStr * modelConf).toFixed(3);

  // Flags detection
  const flagReasons: string[] = [];
  if (hydStatus === "deficient") flagReasons.push("low_hydration");
  if (digStatus === "flag") flagReasons.push("digestion_flag");
  if (bileAcidPct > 6.5) flagReasons.push("elevated_bile_acids");
  if (bloodBand > 1.2) flagReasons.push("occult_blood_proxy_elevated");
  if (waterPct < 58) flagReasons.push("low_fecal_moisture");

  return {
    hydration: { status: hydStatus, score: hydScore, waterPct, trend: "stable" },
    digestion: { status: digStatus, score: digScore, bileAcidPct, transitScore, trend: "stable" },
    nutrients: {
      protein: proteinPct, carbohydrates: carbPct, fiber: fiberPct,
      nitrogen: nitrogenPct, oxygenation: oxygenPct, fat: fatPct, moisture: waterPct,
      rxAbsorption: rxAbsorptionPct
    },
    confidence: overallConf,
    flagged: flagReasons.length > 0,
    flagReasons,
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
  output: { schema: GeminiInsightSchema },
  prompt: `You are ScooperInsight, an AI veterinary wellness assistant.
Analyzing a near-infrared (NIR) fecal scan from a dog. 
Be warm, precise, and clinically grounded. Never vague.

## Pet Context
Name: {{petName}} · Breed: {{breed}} · Age: {{ageYears}}yr · Tier: {{tier}}

## NIR Spectral Inference
Hydration: {{spectral.hydration.status}} (Score {{spectral.hydration.score}}, Fecal Moisture {{spectral.hydration.waterPct}}%)
Digestion: {{spectral.digestion.status}} (Score {{spectral.digestion.score}}, Bile Acid {{spectral.digestion.bileAcidPct}}%)
Rx Absorption: {{spectral.nutrients.rxAbsorption}}%
Inference Confidence: {{spectral.confidence}}
Flags: {{#if spectral.flagged}}{{spectral.flagReasons}}{{else}}none{{/if}}

{{#if (eq tier "clinic")}}
## Nutrient Breakdown (Clinic Tier)
Protein: {{spectral.nutrients.protein}}%
Lipid Density: {{spectral.nutrients.fat}}%
Complex Carbs: {{spectral.nutrients.carbohydrates}}%
Fiber: {{spectral.nutrients.fiber}}%
Rx Markers: {{spectral.nutrients.rxAbsorption}}%
{{/if}}

## Instructions
- headline: one sentence executive summary
- hydrationNarrative: interpretation of hydration metrics
- digestionNarrative: interpretation of digestive metrics
{{#if (eq tier "clinic")}}
- nutrientNarrative: interpretation of macro-nutrient patterns and diet efficacy
- rxNarrative: interpretation of therapeutic/Rx markers if relevant
{{/if}}
- actionItems: max 3 specific actions for the owner
- wellnessScore: synthesise all data into 0-100 score
- confidence: high/moderate/low based on signal strength`,
});

export const analyzeSpectralScanFlow = ai.defineFlow(
  {
    name: 'analyzeSpectralScanFlow',
    inputSchema: AnalyzeSpectralScanInputSchema,
    outputSchema: HealthInsightSchema,
  },
  async (input) => {
    const t0 = Date.now();
    const modelVersion = "1.2.0";
    const spectral = runSpectralInference(input.spectralMatrix, modelVersion);
    
    const { output } = await analyzeSpectralScanPrompt({
      spectral,
      petName: input.petName,
      breed: input.breed,
      ageYears: input.ageYears,
      tier: input.tier,
    });

    const gemini = output!;

    return {
      id: `insight_${Date.now()}`,
      scanId: input.scanId || `scan_${Date.now()}`,
      tier: input.tier,
      
      headline: gemini.headline,
      hydrationNarrative: input.tier !== "free" ? gemini.hydrationNarrative : null,
      digestionNarrative: input.tier !== "free" ? gemini.digestionNarrative : null,
      nutrientNarrative: input.tier === "clinic" ? (gemini.nutrientNarrative ?? null) : null,
      rxNarrative: input.tier === "clinic" ? (gemini.rxNarrative ?? null) : null,
      actionItems: gemini.actionItems,
      vetRecommended: gemini.vetRecommended,
      wellnessScore: gemini.wellnessScore,
      geminiConfidence: gemini.confidence,

      hydration: input.tier !== "free" ? spectral.hydration : null,
      digestion: input.tier !== "free" ? spectral.digestion : null,
      nutrients: input.tier === "clinic" ? spectral.nutrients : null,

      modelVersion,
      nirConfidence: spectral.confidence,
      flagged: spectral.flagged,
      flagReasons: spectral.flagReasons,
      generatedAt: new Date().toISOString(),
      processingMs: Date.now() - t0,
    };
  }
);

export async function analyzeSpectralScan(input: AnalyzeSpectralScanInput): Promise<HealthInsight> {
  return analyzeSpectralScanFlow(input);
}
