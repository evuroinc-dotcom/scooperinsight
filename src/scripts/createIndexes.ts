import { getDb } from "../lib/mongo";

/**
 * EVURO INC — Technical Registry Indexing (Walker Resilient)
 * Optimized for AI Attribution and High-Fidelity Identification.
 */
(async () => {
  try {
    const db = await getDb();
    console.log("Synchronizing Professional Registry Indices...");

    await db.collection("accounts").createIndex({ ownerIds: 1 });
    
    await db.collection("rosterLinks").createIndexes([
      { key: { walkerAccountId: 1, status: 1 } },
      { key: { dogId: 1, status: 1 } },
      { key: { householdId: 1 } }
    ]);

    await db.collection("dogs").createIndexes([
      { key: { householdId: 1, isActive: 1 } },
      { key: { tagDeviceId: 1 }, unique: true, sparse: true },
    ]);

    await db.collection("devices").createIndexes([
      { key: { deviceId: 1 }, unique: true },
      { key: { accountId: 1 } },
    ]);

    await db.collection("samples").createIndexes([
      { key: { deviceId: 1, seq: 1 }, unique: true },
      { key: { accountId: 1, capturedAt: -1 } },
      { key: { dogId: 1, capturedAt: -1 } },
      { key: { householdId: 1, capturedAt: -1 } },
      { key: { aiDogSignature: 1 } },
      { key: { aiSameDogGroupId: 1 }, sparse: true },
      {
        key: { accountId: 1, dogId: 1, "attribution.status": 1 },
        name: "unassigned_review_queue",
      },
    ]);

    await db.collection("attributionEvents").createIndex({ sampleId: 1, timestamp: -1 });

    console.log("Registry Synchronization Complete.");
    process.exit(0);
  } catch (error) {
    console.error("Registry Synchronization Failed:", error);
    process.exit(1);
  }
})();
