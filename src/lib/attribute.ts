import { Db, ObjectId } from "mongodb";

const AUTO_THRESH = 0.85;
const SUGGEST_THRESH = 0.50;
const MIN_SAMPLES_FOR_SPECTRAL = 10;

/**
 * EVURO INC — Bayesian Attribution Engine
 * Orchestrates dog identity recognition via registry priors and biometric fingerprints.
 */

// diagonal-covariance Mahalanobis → Likelihood
function calculateSpectralLikelihood(spec: number[], fp: any) {
  if (!fp || fp.nSamples < MIN_SAMPLES_FOR_SPECTRAL) return 1.0;
  
  let d2 = 0;
  for (let i = 0; i < spec.length; i++) {
    const variance = fp.variance?.[i] || 0.01;
    d2 += Math.pow(spec[i] - fp.centroid[i], 2) / variance;
  }
  // Normalized exponential likelihood
  return Math.exp(-0.5 * d2 / spec.length);
}

// Hazard prior from behavioral cadence
function calculateCadencePrior(hoursSince: number, cadence: any) {
  if (!cadence) return 1.0;
  const mean = cadence.meanIntervalHours || 12;
  const sd = cadence.sdHours || 4;
  const z = (hoursSince - mean) / sd;
  return Math.exp(-0.5 * z * z) + 0.05;
}

export async function attributeSample(db: Db, sampleId: string | ObjectId) {
  const sId = typeof sampleId === 'string' ? new ObjectId(sampleId) : sampleId;
  const s = await db.collection("samples").findOne({ _id: sId });
  if (!s) return;

  const device = await db.collection("devices").findOne({ deviceId: s.deviceId });
  const householdId = s.householdId;

  // 1. Establish Candidates from Registry
  let candidates = device?.eligibleDogIds?.length 
    ? await db.collection("dogs").find({ _id: { $in: device.eligibleDogIds.map((id: string) => new ObjectId(id)) }, isActive: true }).toArray()
    : await db.collection("dogs").find({ householdId, isActive: true }).toArray();

  // 2. Intersect with External Context (Park/Walk Context)
  if (s.externalContext?.dogIds?.length) {
    const extIds = s.externalContext.dogIds.map((id: string) => id.toString());
    candidates = candidates.filter(d => extIds.includes(d._id.toString()));
  }

  // Tier 0: Deterministic Assignment
  if (candidates.length === 1) {
    return finalizeAttribution(db, sId, candidates[0]._id, "registry_single", 1.0, "confirmed");
  }

  // Tier 1-3: Probabilistic posterior
  const scores = candidates.map(dog => {
    // BLE Proximity (if tag present on sample)
    const bleMatch = s.bleTagId && dog.tagDeviceId === s.bleTagId ? 5.0 : 1.0;
    
    // Spectral Fingerprint
    const spectralLik = calculateSpectralLikelihood(s.spectralMatrix || [], dog.fingerprint);
    
    // Cadence
    const hoursSince = dog.lastScanAt ? (Date.now() - new Date(dog.lastScanAt).getTime()) / 3600000 : 24;
    const cadencePrior = calculateCadencePrior(hoursSince, dog.cadence);

    return { 
      dogId: dog._id, 
      name: dog.name,
      score: bleMatch * spectralLik * cadencePrior 
    };
  });

  const totalScore = scores.reduce((a, b) => a + b.score, 0) || 1;
  const results = scores.map(x => ({ 
    dogId: x.dogId.toString(), 
    probability: x.score / totalScore 
  })).sort((a, b) => b.probability - a.probability);

  const top = results[0];
  let status: 'unassigned' | 'suggested' | 'confirmed' = 'unassigned';
  if (top.probability >= AUTO_THRESH) status = 'confirmed';
  else if (top.probability >= SUGGEST_THRESH) status = 'suggested';

  await db.collection("samples").updateOne({ _id: sId }, {
    $set: { 
      dogId: status === 'confirmed' ? new ObjectId(top.dogId) : null,
      attribution: { 
        status, 
        method: "multi_tier_posterior", 
        confidence: top.probability, 
        candidates: results 
      } 
    },
  });

  await db.collection("attributionEvents").insertOne({
    sampleId: sId,
    householdId,
    assignedDogId: status === 'confirmed' ? new ObjectId(top.dogId) : null,
    method: "system_inference",
    confidence: top.probability,
    actor: "system",
    timestamp: new Date()
  });
}

async function finalizeAttribution(db: Db, sampleId: ObjectId, dogId: ObjectId, method: string, confidence: number, status: string) {
  await db.collection("samples").updateOne({ _id: sampleId }, {
    $set: { 
      dogId, 
      attribution: { status, method, confidence, candidates: [{ dogId: dogId.toString(), probability: 1.0 }] } 
    },
  });
  
  await db.collection("attributionEvents").insertOne({
    sampleId,
    assignedDogId: dogId,
    method,
    confidence,
    actor: "system",
    timestamp: new Date()
  });
}

export async function confirmAttribution(db: Db, sampleId: ObjectId, dogId: ObjectId, uid: string) {
  const s = await db.collection("samples").findOne({ _id: sampleId });
  if (!s) return;

  const prevDogId = s.dogId;
  const alpha = 0.1; // Learning rate

  // 1. Update Registry
  await db.collection("samples").updateOne({ _id: sampleId }, {
    $set: { 
      dogId, 
      "attribution.status": "confirmed", 
      "attribution.confirmedBy": uid, 
      "attribution.confirmedAt": new Date() 
    },
  });

  // 2. Audit
  await db.collection("attributionEvents").insertOne({
    sampleId,
    householdId: s.householdId,
    assignedDogId: dogId,
    previousDogId: prevDogId,
    method: "user_confirmation",
    confidence: 1.0,
    actor: uid,
    timestamp: new Date()
  });

  // 3. EMA Training
  const dog = await db.collection("dogs").findOne({ _id: dogId });
  if (!dog) return;

  const spec = s.spectralMatrix || [];
  let fp = dog.fingerprint || { 
    centroid: spec, 
    variance: spec.map(() => 0.01), 
    nSamples: 0 
  };

  const newCentroid = fp.centroid.map((v: number, i: number) => (1 - alpha) * v + alpha * spec[i]);
  const newVariance = fp.variance.map((v: number, i: number) => {
    const diff = Math.pow(spec[i] - newCentroid[i], 2);
    return (1 - alpha) * v + alpha * Math.max(0.0001, diff);
  });

  const hoursSince = dog.lastScanAt ? (Date.now() - new Date(dog.lastScanAt).getTime()) / 3600000 : 12;
  const c = dog.cadence || { meanIntervalHours: 12, sdHours: 4 };
  const newMean = (1 - alpha) * (c.meanIntervalHours || 12) + alpha * hoursSince;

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
