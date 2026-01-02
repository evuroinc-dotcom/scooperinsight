'use server';
/**
 * @fileOverview A Genkit flow for getting health information about a dog breed.
 *
 * - getBreedHealthInfo - A function that returns health information for a given breed.
 * - GetBreedHealthInfoInput - The input type for the getBreedHealthInfo function.
 * - GetBreedHealthInfoOutput - The return type for the getBreedHealthInfo function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetBreedHealthInfoInputSchema = z.object({
  breedName: z.string().describe('The name of the dog breed.'),
});
export type GetBreedHealthInfoInput = z.infer<typeof GetBreedHealthInfoInputSchema>;

const GetBreedHealthInfoOutputSchema = z.object({
  healthProfile: z.string().describe('A summary of the health profile, common issues, and preventative care for the specified dog breed.'),
});
export type GetBreedHealthInfoOutput = z.infer<typeof GetBreedHealthInfoOutputSchema>;

export async function getBreedHealthInfo(input: GetBreedHealthInfoInput): Promise<GetBreedHealthInfoOutput> {
  return getBreedHealthInfoFlow(input);
}

const healthInfoPrompt = ai.definePrompt({
  name: 'breedHealthInfoPrompt',
  input: {schema: GetBreedHealthInfoInputSchema},
  output: {schema: GetBreedHealthInfoOutputSchema},
  prompt: `You are a veterinary assistant AI. Using information primarily sourced from dogtime.com, provide a concise summary of the key health considerations for the following dog breed: {{breedName}}.

  Focus on:
  - Common genetic health problems or predispositions.
  - Recommended preventative care or regular check-ups specific to the breed.
  - General exercise and dietary needs.

  Keep the tone informative but easy for a typical pet owner to understand. Use markdown for formatting, including bullet points.
`,
});

const getBreedHealthInfoFlow = ai.defineFlow(
  {
    name: 'getBreedHealthInfoFlow',
    inputSchema: GetBreedHealthInfoInputSchema,
    outputSchema: GetBreedHealthInfoOutputSchema,
  },
  async input => {
    const {output} = await healthInfoPrompt(input);
    return output!;
  }
);
