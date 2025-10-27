'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating health insights for a pet based on simulated scan data.
 *
 * - generateHealthInsights - A function that orchestrates the generation of health insights.
 * - HealthInsightsInput - The input type for the generateHealthInsights function.
 * - HealthInsightsOutput - The output type for the generateHealthInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HealthInsightsInputSchema = z.object({
  petName: z.string().describe('The name of the pet.'),
  scanDate: z.string().describe('The date of the scan.'),
  moistureLevel: z.number().describe('The moisture level in the sample (percentage).'),
  proteinLevel: z.number().describe('The protein level in the sample (percentage).'),
  compositionMarkers: z.string().describe('Qualitative description of composition markers.'),
  historicalTrends: z.string().describe('Description of historical health trends.'),
});
export type HealthInsightsInput = z.infer<typeof HealthInsightsInputSchema>;

const HealthInsightsOutputSchema = z.object({
  overallStatus: z.string().describe('Overall health status of the pet.'),
  healthScore: z.number().describe('A numerical health score for the pet.'),
  moistureStatus: z.string().describe('Moisture level status and recommendation.'),
  proteinStatus: z.string().describe('Protein level status and recommendation.'),
  additionalInsights: z.string().describe('Any additional insights or recommendations.'),
});
export type HealthInsightsOutput = z.infer<typeof HealthInsightsOutputSchema>;

export async function generateHealthInsights(input: HealthInsightsInput): Promise<HealthInsightsOutput> {
  return generateHealthInsightsFlow(input);
}

const healthInsightsPrompt = ai.definePrompt({
  name: 'healthInsightsPrompt',
  input: {schema: HealthInsightsInputSchema},
  output: {schema: HealthInsightsOutputSchema},
  prompt: `You are an AI assistant specialized in generating health insights for pets based on their waste sample analysis.

  Here is the data from the latest waste sample scan:
  Pet Name: {{petName}}
  Scan Date: {{scanDate}}
  Moisture Level: {{moistureLevel}}%
  Protein Level: {{proteinLevel}}%
  Composition Markers: {{compositionMarkers}}
  Historical Trends: {{historicalTrends}}

  Based on the information provided, generate a comprehensive health insight report for the pet. The report should include:
  - An overall health status (e.g., "All Systems Normal", "Minor Concerns Detected").
  - A health score out of 100.
  - A moisture level analysis, including status and recommendations (e.g., "Normal", "Slightly High", "Maintain current levels").
  - A protein level analysis, including status and recommendations.
  - Any additional insights or recommendations based on the data.

  Ensure the insights are clear, concise, and easy to understand for pet owners. Tailor the response to be specific and actionable.
`,
});

const generateHealthInsightsFlow = ai.defineFlow(
  {
    name: 'generateHealthInsightsFlow',
    inputSchema: HealthInsightsInputSchema,
    outputSchema: HealthInsightsOutputSchema,
  },
  async input => {
    const {output} = await healthInsightsPrompt(input);
    return output!;
  }
);
