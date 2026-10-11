'use server';
/**
 * @fileOverview ScooperInsight — attributeSampleFlow
 * Orchestrates dog attribution using spectral fingerprints, BLE proximity, and cadence priors.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { adminDb } from '@/lib/firebase-admin';

const AttributionCandidateSchema = z.object({
  dogId: z.string(),
  probability: z.number(),
  reason: z.string(),
});

const AttributeSampleOutputSchema = z.object({
  status: z.enum(['unassigned', 'suggested', 'confirmed']),
  method: z.string(),
  confidence: z.number(),
  candidates: z.array(AttributionCandidateSchema),
});

export type AttributeSampleOutput = z.infer<typeof AttributeSampleOutputSchema>;

/**
 * Calculates Mahalanobis Distance (simplified diagonal covariance for prototype)
 */
function calculateSpectralLikelihood(sample: number[], centroid: number[], covariance: number[][]) {
  if (!centroid || centroid.length !== 128) return 0.5;
  
  let d2 = 0;
  for (let i = 0; i < 128; i++) {
    const variance = (covariance && covariance[i] && covariance[i][i]) || 0.01;
    d2 += Math.pow(sample[i] - centroid[i], 2) / variance;
  }
  return Math.exp(-0.5 * d2);
}

export const attributeSampleFlow = ai.defineFlow(
  {
    name: 'attributeSampleFlow',
    inputSchema: z.object({ userId: z.string(), scanId: z.string() }),
    outputSchema: AttributeSampleOutputSchema,
  },
  async (input) => {
    const db = adminDb();
    const scanSnap = await db.collection('users').doc(input.userId).collection('scans').doc(input.scanId).get();
    if (!scanSnap.exists) throw new Error("Scan not found");
    const scanData = scanSnap.data()!;
    const spectral = scanData.spectralMatrix as number[];

    const petsSnap = await db.collection('users').doc(input.userId).collection('pets').get();
    const pets = petsSnap.docs.map(d => ({ id: d.id, ...d.data() }));

    // Tier 0: Single Dog Household
    if (pets.length === 1) {
      return {
        status: 'confirmed',
        method: 'walk_single',
        confidence: 1.0,
        candidates: [{ dogId: pets[0].id, probability: 1.0, reason: 'Only dog in household' }]
      };
    }

    const likelihoods = pets.map((pet: any) => {
      let score = 1.0;
      let reasons: string[] = [];

      // Tier 1: BLE Proximity
      if (scanData.bleTagId && pet.bleTagId === scanData.bleTagId) {
        score *= 10;
        reasons.push('BLE tag match');
      }

      // Tier 2: Spectral Fingerprint (Mahalanobis)
      if (pet.fingerprint) {
        const likelihood = calculateSpectralLikelihood(spectral, pet.fingerprint.centroid, pet.fingerprint.covariance);
        score *= (likelihood * 5);
        reasons.push('Spectral signature match');
      }

      // Tier 3: Cadence Hazard Prior
      if (pet.cadence && pet.lastScanAt) {
        const hoursSince = (Date.now() - pet.lastScanAt.toMillis()) / 3600000;
        const diff = Math.abs(hoursSince - (pet.cadence.meanIntervalHours || 12));
        const cadenceScore = Math.exp(-0.5 * Math.pow(diff / (pet.cadence.sdHours || 4), 2));
        score *= (cadenceScore + 0.5);
        reasons.push('Schedule alignment');
      }

      return { dogId: pet.id, score, reason: reasons.join(', ') || 'General probability' };
    });

    // Normalize
    const totalScore = likelihoods.reduce((a, b) => a + b.score, 0);
    const candidates = likelihoods.map(l => ({
      dogId: l.dogId,
      probability: l.score / totalScore,
      reason: l.reason
    })).sort((a, b) => b.probability - a.probability);

    const top = candidates[0];
    let status: 'unassigned' | 'suggested' | 'confirmed' = 'unassigned';
    if (top.probability > 0.85) status = 'confirmed';
    else if (top.probability > 0.50) status = 'suggested';

    return {
      status,
      method: status === 'confirmed' ? 'multi_tier_consensus' : 'uncertain_probabilistic',
      confidence: top.probability,
      candidates
    };
  }
);
