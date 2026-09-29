import { genkit } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';

/**
 * ScooperInsight ® — Genkit Configuration
 * Powered by Gemini Flash for high-fidelity metabolic synthesis.
 */
export const ai = genkit({
  plugins: [googleAI({
    apiKey: process.env.GEMINI_API_KEY,
  })],
  model: 'gemini-flash-latest',
});