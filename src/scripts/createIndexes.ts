import { getDb } from "../lib/mongo";

/**
 * EVURO INC — Technical Registry Indexing
 * Synchronizes MongoDB Atlas indices with clinical data requirements.
 */
(async () => {
  try {
    const db = await getDb();
    
    console.log("Synchronizing Technical Registry Indices...");

    // Households: Identity lookups
    await db.collection("households").createIndexes([
      { key: { ownerIds: 1 } },
    ]);

    // Dogs: Biometric fingerprints and identity tags
    await db.collection("dogs").createIndexes([
      { key: { householdId: 1, isActive: 1 } },
      { key: { bleTagId: 1 }, unique: true, sparse: true },
    ]);

    // Scoopers: Hardware unit registry
    await db.collection("scoopers").createIndexes([
      { key: { deviceId: 1 }, unique: true },
      { key: { householdId: 1 } },
    ]);

    // Samples: High-fidelity telemetry and attribution queue
    await db.collection("samples").createIndexes([
      { key: { dogId: 1, capturedAt: -1 } },
      { key: { householdId: 1, capturedAt: -1 } },
      { key: { scooperId: 1, capturedAt: -1 } },
      { key: { walkId: 1 }, sparse: true },
      {
        key: { householdId: 1, capturedAt: -1 },
        partialFilterExpression: { "attribution.status": { $in: ["unassigned", "suggested"] } },
        name: "attribution_review_queue",
      },
    ]);

    // Walks: Temporal session tracking
    await db.collection("walks").createIndexes([
      { key: { householdId: 1, startedAt: -1 } },
      { key: { dogIds: 1, startedAt: -1 } },
    ]);

    // Attribution Events: Identity audit log
    await db.collection("attributionEvents").createIndex({ sampleId: 1, timestamp: -1 });

    console.log("Technical Registry Synchronization Complete.");
    process.exit(0);
  } catch (error) {
    console.error("Registry Synchronization Failed:", error);
    process.exit(1);
  }
})();
