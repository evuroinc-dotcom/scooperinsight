import { Db, ObjectId } from "mongodb";
import crypto from "crypto";

const AUTO_THRESH = 0.85;
const SUGGEST_THRESH = 0.50;
const MIN_SAMPLES_FOR_SPECTRAL = 10;
const COSINE_SIMILARITY_THRESH = 0.96;
const IDENTITY_CHAIN_THRESH = 0.985; // Very high similarity for SameDogGroup

/**
 * EVURO INC — Resilient Attribution Engine
 * Orchestrates Bayesian identity recognition and spectral fingerprinting.
 */

// Generate a deterministic signature from the spectral matrix
function generateSpectralSignature(matrix: number[]): string {
  const buffer = Buffer.from(new Float32Array(matrix).buffer);
  return crypto.createHash('sha256').update(buffer).digest('hex').slice(0, 16);
}

function calculateCosineSimilarity(a: number[], b: number[]) {
  if (!a || !b || a.length !== b.length) return 0;
  let dot = 0, mA = 0, mB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    mA += a[i] * a[i];
    mB += b[i] * b[i];
  }
  return dot / (Math.sqrt(mA) * Math.sqrt(mB));
}

// diagonal-covariance Mahalanobis → Likelihood
function calculateSpectralLikelihood(spec: number[], fp: any) {
  if (!fp || fp.nSamples < MIN_SAMPLES_FOR_SPECTRAL) return 1.0;
  let d2 = 0;
  for (let i = 0; i < spec.length; i++) {
    const variance = fp.variance?.[i] || 0.01;
    d2 += Math.pow(spec[i] - fp.centroid[i], 2) / variance;
  }
  return Math.exp(-0.5 * d2 / spec.length);
}

// Behavioral Cadence Prior
function calculateCadencePrior(hoursSince: number, cadence: any) {
  if (!cadence) return 1.0;
  const mean = cadence.meanIntervalHours || 12;
  const sd = cadence.sdHours || 4;
  const z = (hoursSince - mean) / sd;
  return Math.exp(-0.5 * z * z) + 0.05;
}

export async function attributeSample(db: Db, sampleId: ObjectId) {
  const s = await db.collection("samples").findOne({ _id: sampleId });
  if (!s) return;

  const device = await db.collection("devices").findOne({ deviceId: s.deviceId });
  if (!device) return;

  const account = await db.collection("accounts").findOne({ _id: device.accountId });
  
  // 1. Generate AI Signature
  const signature = generateSpectralSignature(s.spectralMatrix);

  // 2. Identify Same-Dog Group (Look back 4 hours)
  const recentSamples = await db.collection("samples").find({
    accountId: account?._id,
    capturedAt: { $gt: new Date(Date.now() - 4 * 3600000) },
    _id: { $ne: s._id }
  }).sort({ capturedAt: -1 }).toArray();

  let sameDogGroupId: ObjectId | null = null;
  for (const prev of recentSamples) {
    const sim = calculateCosineSimilarity(s.spectralMatrix, prev.spectralMatrix);
    if (sim >= IDENTITY_CHAIN_THRESH) {
      sameDogGroupId = prev.aiSameDogGroupId || prev._id;
      break;
    }
  }

  // 3. Determine Candidate Roster
  let candidates = [];
  if (account?.type === 'walker') {
    const roster = await db.collection("rosterLinks").find({ 
      walkerAccountId: account._id, 
      status: "active" 
    }).toArray();
    const dogIds = roster.map(r => r.dogId);
    candidates = await db.collection("dogs").find({ _id: { $in: dogIds }, isActive: true }).toArray();
  } else {
    candidates = device.eligibleDogIds?.length 
      ? await db.collection("dogs").find({ _id: { $in: device.eligibleDogIds.map((id: string) => new ObjectId(id)) }, isActive: true }).toArray()
      : await db.collection("dogs").find({ householdId: device.householdId, isActive: true }).toArray();
  }

  // Intersect with external context (e.g. from EVUROPark)
  if (s.externalContext?.dogIds?.length) {
    const extIds = s.externalContext.dogIds.map((id: string) => id.toString());
    candidates = candidates.filter(d => extIds.includes(d._id.toString()));
  }

  if (candidates.length === 0) {
    await db.collection("samples").updateOne({ _id: sampleId }, {
      $set: { 
        aiDogSignature: signature,
        aiSameDogGroupId: sameDogGroupId
      }
    });
    return;
  }

  // Tier 0: Deterministic Single Candidate
  if (candidates.length === 1) {
    return finalizeAttribution(db, sampleId, candidates[0], "registry_single", 1.0, "auto", signature, sameDogGroupId);
  }

  // Tier 1-3: Bayesian Posterior
  const scores = candidates.map(dog => {
    const bleMatch = s.bleTagId && dog.tagDeviceId === s.bleTagId ? 10.0 : 1.0;
    const spectralLik = calculateSpectralLikelihood(s.spectralMatrix || [], dog.fingerprint);
    const hoursSince = dog.lastScanAt ? (Date.now() - new Date(dog.lastScanAt).getTime()) / 3600000 : 24;
    const cadencePrior = calculateCadencePrior(hoursSince, dog.cadence);
    return { dog, score: bleMatch * spectralLik * cadencePrior };
  });

  const totalScore = scores.reduce((a, b) => a + b.score, 0) || 1;
  const results = scores.map(x => ({ 
    dogId: x.dog._id, 
    probability: x.score / totalScore 
  })).sort((a, b) => b.probability - a.probability);

  const top = results[0];
  let status: 'unassigned' | 'suggested' | 'auto' = 'unassigned';
  if (top.probability >= AUTO_THRESH) status = 'auto';
  else if (top.probability >= SUGGEST_THRESH) status = 'suggested';

  const assignedDog = candidates.find(d => d._id.equals(top.dogId));
  
  await db.collection("samples").updateOne({ _id: sampleId }, {
    $set: { 
      dogId: status === 'auto' ? top.dogId : null,
      householdId: status === 'auto' ? assignedDog.householdId : null,
      aiDogSignature: signature,
      aiSameDogGroupId: sameDogGroupId,
      aiConfidence: top.probability,
      aiIdentifiedDogId: top.dogId,
      attribution: { 
        status, 
        method: "multi_tier_posterior", 
        confidence: top.probability, 
        candidates: results.map(r => ({ ...r, dogId: r.dogId.toString() }))
      } 
    },
  });

  if (status === 'auto') {
    await logAttributionEvent(db, sampleId, assignedDog.householdId, top.dogId, "system_auto", top.probability);
  }
}

async function finalizeAttribution(db: Db, sampleId: ObjectId, dog: any, method: string, confidence: number, status: string, signature: string, sameDogGroupId: ObjectId | null) {
  await db.collection("samples").updateOne({ _id: sampleId }, {
    $set: { 
      dogId: dog._id, 
      householdId: dog.householdId,
      aiDogSignature: signature,
      aiSameDogGroupId: sameDogGroupId,
      aiConfidence: confidence,
      aiIdentifiedDogId: dog._id,
      attribution: { 
        status, 
        method, 
        confidence, 
        candidates: [{ dogId: dog._id.toString(), probability: 1.0 }] 
      } 
    },
  });
  await logAttributionEvent(db, sampleId, dog.householdId, dog._id, method, confidence);
}

async function logAttributionEvent(db: Db, sampleId: ObjectId, householdId: ObjectId, dogId: ObjectId, method: string, confidence: number, actor: string = "system") {
  await db.collection("attributionEvents").insertOne({
    sampleId, householdId, assignedDogId: dogId,
    method, confidence, actor, timestamp: new Date()
  });
}

export async function clusterUnassignedSamples(db: Db, accountId: string) {
  const accId = new ObjectId(accountId);
  const samples = await db.collection("samples").find({
    accountId: accId,
    dogId: null,
    "attribution.status": { $in: ["unassigned", "suggested"] },
    capturedAt: { $gt: new Date(Date.now() - 48 * 3600000) }
  }).sort({ capturedAt: 1 }).toArray();

  const clusters: any[] = [];
  const visited = new Set();

  for (let i = 0; i < samples.length; i++) {
    if (visited.has(samples[i]._id.toString())) continue;
    const cluster = [samples[i]];
    visited.add(samples[i]._id.toString());

    for (let j = i + 1; j < samples.length; j++) {
      if (visited.has(samples[j]._id.toString())) continue;
      
      const timeDiffHours = Math.abs(samples[i].capturedAt.getTime() - samples[j].capturedAt.getTime()) / 3600000;
      if (timeDiffHours > 4) continue;

      const sim = calculateCosineSimilarity(samples[i].spectralMatrix, samples[j].spectralMatrix);
      if (sim >= COSINE_SIMILARITY_THRESH) {
        cluster.push(samples[j]);
        visited.add(samples[j]._id.toString());
      }
    }
    clusters.push({ id: `cluster_${samples[i]._id}`, samples: cluster });
  }
  return clusters;
}

export async function confirmAttribution(db: Db, sampleId: ObjectId, dogId: ObjectId, uid: string) {
  const s = await db.collection("samples").findOne({ _id: sampleId });
  const dog = await db.collection("dogs").findOne({ _id: dogId });
  if (!s || !dog) return;

  const alpha = 0.1;

  await db.collection("samples").updateOne({ _id: sampleId }, {
    $set: { 
      dogId, 
      householdId: dog.householdId,
      "attribution.status": "confirmed", 
      "attribution.confirmedBy": uid, 
      "attribution.confirmedAt": new Date() 
    },
  });

  await logAttributionEvent(db, sampleId, dog.householdId, dogId, "user_confirmation", 1.0, uid);

  const spec = s.spectralMatrix || [];
  let fp = dog.fingerprint || { centroid: spec, variance: spec.map(() => 0.01), nSamples: 0 };
  const newCentroid = fp.centroid.map((v: number, i: number) => (1 - alpha) * v + alpha * spec[i]);
  const newVariance = fp.variance.map((v: number, i: number) => (1 - alpha) * v + alpha * Math.max(0.0001, Math.pow(spec[i] - newCentroid[i], 2)));

  const hoursSince = dog.lastScanAt ? (Date.now() - new Date(dog.lastScanAt).getTime()) / 3600000 : 12;
  const newMean = (1 - alpha) * (dog.cadence?.meanIntervalHours || 12) + alpha * hoursSince;

  await db.collection("dogs").updateOne({ _id: dogId }, {
    $set: {
      "fingerprint.centroid": newCentroid,
      "fingerprint.variance": newVariance,
      "fingerprint.nSamples": (fp.nSamples || 0) + 1,
      "fingerprint.updatedAt": new Date(),
      "cadence.meanIntervalHours": newMean,
      lastScanAt: new Date()
    }
  });
}
