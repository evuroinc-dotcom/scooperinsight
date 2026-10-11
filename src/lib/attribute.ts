import { Db, ObjectId } from "mongodb";

const AUTO = 0.85, SUGGEST = 0.5, MIN_FP = 10;

/**
 * EVURO INC — Dog Attribution Engine
 * Multi-tier identity recognition via spectral fingerprints and cadence priors.
 */

// Diagonal-covariance Mahalanobis → Likelihood
function fpLik(spec: number[], fp: any) {
  if (!fp || fp.nSamples < MIN_FP) return 1; // Neutral until trained
  let d2 = 0;
  for (let i = 0; i < spec.length; i++) {
    const v = fp.variance?.[i] || 0.01;
    d2 += Math.pow(spec[i] - (fp.centroid?.[i] || 0), 2) / v;
  }
  return Math.exp(-0.5 * d2 / spec.length);
}

// Hazard prior from time since this dog's last sample
function cadencePrior(hoursSince: number, c: any) {
  if (!c) return 1;
  const z = (hoursSince - (c.meanIntervalHours || 12)) / (c.sdHours || 4);
  return Math.exp(-0.5 * z * z) + 0.05; // Floor so no dog hits zero
}

export async function attributeSample(db: Db, sampleId: ObjectId) {
  const s = await db.collection("samples").findOne({ _id: sampleId });
  if (!s) return;

  const walk = s.walkId ? await db.collection("walks").findOne({ _id: s.walkId }) : null;
  const candidateIds: ObjectId[] = walk?.dogIds?.length
    ? walk.dogIds
    : (await db.collection("dogs").find({ householdId: s.householdId, isActive: true }).toArray()).map(d => d._id);

  // Tier 0: Single Dog Household (Deterministic)
  if (candidateIds.length === 1) {
    return finalize(db, s, candidateIds[0], "walk_single", 1.0, [{ dogId: candidateIds[0], score: 1.0 }], "confirmed");
  }

  const dogs = await db.collection("dogs").find({ _id: { $in: candidateIds } }).toArray();
  const scores: { dogId: ObjectId; score: number }[] = [];

  for (const d of dogs) {
    // Tier 1: BLE Proximity
    const prox = s.bleTagId ? (s.bleTagId === d.bleTagId ? 0.9 : 0.1) : 0.5;
    
    // Tier 3: Behavioral Cadence
    const last = await db.collection("samples").findOne(
      { dogId: d._id, capturedAt: { $lt: s.capturedAt } }, 
      { sort: { capturedAt: -1 } }
    );
    const hrs = last ? (new Date(s.capturedAt).getTime() - new Date(last.capturedAt).getTime()) / 36e5 : 24;
    
    // Tier 2: Spectral Fingerprint Likelihood
    const lik = prox * fpLik(s.spectralMatrix || [], d.fingerprint) * cadencePrior(hrs, d.cadence);
    scores.push({ dogId: d._id, score: lik });
  }

  const total = scores.reduce((a, b) => a + b.score, 0) || 1;
  const post = scores.map(x => ({ dogId: x.dogId, score: x.score / total })).sort((a, b) => b.score - a.score);
  const top = post[0];
  const method = s.bleTagId ? "ble_tag" : "fingerprint";

  if (top.score >= AUTO) return finalize(db, s, top.dogId, method, top.score, post, "confirmed");
  if (top.score >= SUGGEST) return finalize(db, s, top.dogId, method, top.score, post, "suggested");
  
  return db.collection("samples").updateOne({ _id: s._id }, {
    $set: { dogId: null, attribution: { status: "unassigned", method, confidence: top.score, candidates: post } },
  });
}

async function finalize(db: Db, s: any, dogId: ObjectId, method: string, conf: number, cands: any[], status = "confirmed") {
  await db.collection("samples").updateOne({ _id: s._id }, {
    $set: { dogId, attribution: { status, method, confidence: conf, candidates: cands } },
  });
  
  await db.collection("attributionEvents").insertOne({
    sampleId: s._id,
    householdId: s.householdId,
    assignedDogId: dogId,
    method,
    confidence: conf,
    actor: "system",
    timestamp: new Date(),
  });
}

export async function confirmAttribution(db: Db, sampleId: ObjectId, dogId: ObjectId, uid: string) {
  const s = await db.collection("samples").findOne({ _id: sampleId });
  if (!s) return;

  const previousDogId = s.dogId;

  // 1. Update Sample Registry
  await db.collection("samples").updateOne({ _id: sampleId }, {
    $set: { 
      dogId, 
      "attribution.status": "confirmed", 
      "attribution.confirmedBy": uid, 
      "attribution.confirmedAt": new Date() 
    },
  });

  // 2. Audit Event
  await db.collection("attributionEvents").insertOne({
    sampleId,
    householdId: s.householdId,
    assignedDogId: dogId,
    previousDogId: previousDogId ?? null,
    method: "user",
    confidence: 1.0,
    actor: uid,
    timestamp: new Date(),
  });

  // 3. Biometric Learning (EMA Update)
  const last = await db.collection("samples").findOne(
    { dogId, capturedAt: { $lt: s.capturedAt } }, 
    { sort: { capturedAt: -1 } }
  );
  const hrs = last ? (new Date(s.capturedAt).getTime() - new Date(last.capturedAt).getTime()) / 36e5 : 12;
  
  await updateLearning(db, dogId, s.spectralMatrix, hrs);
}

async function updateLearning(db: Db, dogId: ObjectId, spec: number[], hrs: number) {
  const alpha = 0.1;
  const dog = await db.collection("dogs").findOne({ _id: dogId });
  if (!dog) return;

  let fp = dog.fingerprint || { 
    centroid: spec, 
    variance: spec.map(() => 0.01), 
    nSamples: 0 
  };
  const n = fp.nSamples + 1;

  // EMA update of Biometric Centroid & Variance
  const newCentroid = fp.centroid.map((v: number, i: number) => (1 - alpha) * v + alpha * spec[i]);
  const newVariance = fp.variance.map((v: number, i: number) => {
    const diff = Math.pow(spec[i] - newCentroid[i], 2);
    return (1 - alpha) * v + alpha * diff;
  });

  // EMA update of Behavioral Cadence
  const c = dog.cadence || { meanIntervalHours: 12, sdHours: 4 };
  const newMean = (1 - alpha) * (c.meanIntervalHours || 12) + alpha * hrs;

  await db.collection("dogs").updateOne({ _id: dogId }, {
    $set: {
      "fingerprint.centroid": newCentroid,
      "fingerprint.variance": newVariance,
      "fingerprint.nSamples": n,
      "fingerprint.updatedAt": new Date(),
      "cadence.meanIntervalHours": newMean,
      lastScanAt: new Date()
    }
  });
}
