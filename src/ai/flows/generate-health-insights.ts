
'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating health insights for a pet based on simulated scan data from a walk.
 *
 * - generateHealthInsights - A function that orchestrates the generation of health insights.
 * - HealthInsightsInput - The input type for the generateHealthInsights function.
 * - HealthInsightsOutput - The output type for the generateHealthInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { BREED_NARRATIVES } from '@/data/breedNarratives';

const HealthInsightsInputSchema = z.object({
  nickname: z.string().describe("The pet's nickname."),
  breed: z.string().describe("The pet's breed."),
  timestamp: z.string().describe('The ISO 8601 timestamp of the walk.'),
  hydrationStatus: z.string().describe('The hydration status from the scan (e.g., "amber", "clear", "dark").'),
  petHeartRate: z.number().describe("The pet's average heart rate during the walk."),
  signals: z.object({
    carbohydrate: z.array(z.number()).describe('An array of carbohydrate signal readings.'),
    protein: z.array(z.number()).describe('An array of protein signal readings.'),
    oxygen: z.array(z.number()).describe('An array of oxygen signal readings.'),
    nitrogen: z.array(z.number()).describe('An array of nitrogen signal readings.'),
  }),
});
export type HealthInsightsInput = z.infer<typeof HealthInsightsInputSchema>;

export const HealthInsightsOutputSchema = z.object({
  overallStatus: z.string().describe('A one-sentence overall health status of the pet (e.g., "Good health, but watch hydration.").'),
  healthScore: z.number().describe('A numerical health score for the pet, from 0 to 100.'),
  hydrationAnalysis: z.string().describe('Analysis of the hydration status with recommendations.'),
  heartRateAnalysis: z.string().describe("Analysis of the pet's heart rate, comparing it to typical rates for its breed."),
  carbohydrateAnalysis: z.string().describe('Analysis of the carbohydrate levels with recommendations.'),
  proteinAnalysis: z.string().describe('Analysis of the protein levels with recommendations.'),
  oxygenAnalysis: z.string().describe('Analysis of the oxygen levels with recommendations.'),
  nitrogenAnalysis: z.string().describe('Analysis of the nitrogen levels with recommendations.'),
  narrativeSummary: z.string().describe('A calm, journal-style health summary.'),
});
export type HealthInsightsOutput = z.infer<typeof HealthInsightsOutputSchema>;

export async function generateHealthInsights(input: HealthInsightsInput): Promise<HealthInsightsOutput> {
  return generateHealthInsightsFlow(input);
}

const ProfileSchema = z.object({
    baseline: z.string(),
    care: z.string(),
});

const PromptInputSchema = z.intersection(HealthInsightsInputSchema, z.object({ profile: ProfileSchema }));

const healthInsightsPrompt = ai.definePrompt({
  name: 'healthInsightsPrompt',
  input: {schema: PromptInputSchema},
  output: {schema: HealthInsightsOutputSchema},
  prompt: `You are an AI veterinarian analyzing a health report for a pet named {{nickname}}, who is a {{breed}}.
The data was collected during a walk on {{timestamp}}.

Analyze the following data points. For each of the signal arrays, calculate the average to determine the primary reading.

- Hydration Status: "{{hydrationStatus}}"
- Pet's Average Heart Rate: {{petHeartRate}} bpm
- Carbohydrate Signal Readings: [{{#each signals.carbohydrate}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}]
- Protein Signal Readings: [{{#each signals.protein}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}]
- Oxygen Signal Readings: [{{#each signals.oxygen}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}]
- Nitrogen Signal Readings: [{{#each signals.nitrogen}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}]

Based on this data, provide the structured analysis for all fields in the output schema.

For the 'narrativeSummary' field, generate a calm, journal-style health summary.
For this summary, use the following context:

Breed insight:
{{{profile.baseline}}}

The tone for the narrative summary should be:
- Informative
- Reassuring
- Non-diagnostic
- Modern

End the narrative summary with a supportive care note:
{{{profile.care}}}
`,
});

const generateHealthInsightsFlow = ai.defineFlow(
  {
    name: 'generateHealthInsightsFlow',
    inputSchema: HealthInsightsInputSchema,
    outputSchema: HealthInsightsOutputSchema,
  },
  async input => {
    const profile = BREED_NARRATIVES[input.breed] || BREED_NARRATIVES.default;
    const promptInput = { ...input, profile };
    const {output} = await healthInsightsPrompt(promptInput);
    return output!;
  }
);
