import { getDb } from '@/lib/mongo';
import { ObjectId } from 'mongodb';

/**
 * EVURO INC — Dog Attribution Engine
 * Multi-tier identity recognition via spectral fingerprints and cadence priors.
 */

export async function attributeSample(sampleId: string) {
  const db = await getDb();
  const sample = await db.collection('samples').findOne({ _id: new ObjectId(sampleId) });
  if (!sample) return;

  const dogs = await db.collection('dogs').find({ householdId: sample.householdId }).toArray();

  // Tier 0: Single Dog Household (Deterministic Assignment)
  if (dogs.length === 1) {
    await db.collection('samples').updateOne(
      { _id: new ObjectId(sampleId) },
      { $set: { 
        dogId: dogs[0]._id, 
        'attribution.status': 'confirmed',
        'attribution.method': 'walk_single',
        'attribution.confidence': 1.0
      }}
    );
    return;
  }

  // Tiered Bayesian Calculation
  const candidates = dogs.map(dog => {
    let score = 1.0;
    
    // Tier 1: BLE Match
    if (sample.bleTagId && dog.bleTagId === sample.bleTagId) {
      score *= 10;
    }

    // Tier 2: Spectral Fingerprint (Mahalanobis Distance Approximation)
    if (dog.fingerprint?.centroid) {
      const dist = calculateSpectralDistance(sample.spectralMatrix, dog.fingerprint.centroid, dog.fingerprint.variance);
      score *= Math.exp(-0.5 * dist);
    }

    // Tier 3: Cadence Hazard Prior
    if (dog.cadence && dog.lastScanAt) {
      const hoursSince = (Date.now() - new Date(dog.lastScanAt).getTime()) / 3600000;
      const cadenceScore = Math.exp(-0.5 * Math.pow((hoursSince - dog.cadence.meanIntervalHours) / dog.cadence.sdHours, 2));
      score *= (cadenceScore + 0.1);
    }

    return { dogId: dog._id, score };
  });

  const totalScore = candidates.reduce((a, b) => a + b.score, 0) || 1;
  const normalized = candidates.map(c => ({
    dogId: c.dogId,
    probability: c.score / totalScore
  })).sort((a, b) => b.probability - a.probability);

  const top = normalized[0];
  const status = top.probability > 0.85 ? 'confirmed' : top.probability > 0.50 ? 'suggested' : 'unassigned';

  await db.collection('samples').updateOne(
    { _id: new ObjectId(sampleId) },
    { $set: {
      dogId: status === 'confirmed' ? top.dogId : null,
      'attribution.status': status,
      'attribution.method': 'multi_tier_consensus',
      'attribution.confidence': top.probability,
      'attribution.candidates': normalized.slice(0, 3)
    }}
  );
}

function calculateSpectralDistance(sample: number[], centroid: number[], variance: number[]) {
  if (sample.length !== centroid.length) return 100;
  return sample.reduce((sum, val, i) => sum + Math.pow(val - centroid[i], 2) / (variance[i] || 0.01), 0);
}

export async function confirmAttribution(sampleId: string, dogId: string, actor: string = 'user') {
  const db = await getDb();
  const sample = await db.collection('samples').findOne({ _id: new ObjectId(sampleId) });
  const dog = await db.collection('dogs').findOne({ _id: new ObjectId(dogId) });

  if (!sample || !dog) throw new Error("Registry record missing for confirmation.");

  const alpha = 0.1; // Learning rate for EMA
  const spectral = sample.spectralMatrix as number[];

  // Update Biometric Fingerprint (EMA)
  const newCentroid = dog.fingerprint?.centroid 
    ? dog.fingerprint.centroid.map((v: number, i: number) => (1 - alpha) * v + alpha * spectral[i])
    : spectral;

  const newVariance = dog.fingerprint?.variance
    ? dog.fingerprint.variance.map((v: number, i: number) => (1 - alpha) * v + alpha * Math.pow(spectral[i] - newCentroid[i], 2))
    : Array(128).fill(0.01);

  // Update Behavioral Cadence
  let newMeanInterval = dog.cadence?.meanIntervalHours || 12;
  if (dog.lastScanAt) {
    const hours = (Date.now() - new Date(dog.lastScanAt).getTime()) / 3600000;
    newMeanInterval = (1 - alpha) * newMeanInterval + alpha * hours;
  }

  // 1. Update Dog Registry
  await db.collection('dogs').updateOne(
    { _id: dog._id },
    { 
      $set: {
        'fingerprint.centroid': newCentroid,
        'fingerprint.variance': newVariance,
        'fingerprint.nSamples': (dog.fingerprint?.nSamples || 0) + 1,
        'fingerprint.updatedAt': new Date(),
        'cadence.meanIntervalHours': newMeanInterval,
        lastScanAt: new Date()
      }
    }
  );

  // 2. Update Sample Attribution
  await db.collection('samples').updateOne(
    { _id: sample._id },
    { $set: { 
      dogId: dog._id, 
      'attribution.status': 'confirmed',
      'attribution.confirmedBy': actor,
      'attribution.confirmedAt': new Date()
    }}
  );

  // 3. Record Attribution Event (Audit Log)
  await db.collection('attributionEvents').insertOne({
    sampleId: sample._id,
    householdId: sample.householdId,
    assignedDogId: dog._id,
    previousDogId: sample.dogId,
    method: 'user_confirmation',
    confidence: 1.0,
    actor,
    timestamp: new Date()
  });
}
