import { getDb } from "../lib/mongo";

/**
 * EVURO INC — Technical Registry Indexing
 * Synchronizes MongoDB Atlas indices with clinical requirements.
 */
(async () => {
  try {
    const db = await getDb();
    console.log("Synchronizing Technical Registry Indices...");

    // Householding
    await db.collection("households").createIndexes([
      { key: { ownerIds: 1 } },
    ]);

    // Identity
    await db.collection("dogs").createIndexes([
      { key: { householdId: 1, isActive: 1 } },
      { key: { tagDeviceId: 1 }, unique: true, sparse: true },
    ]);

    // Registry
    await db.collection("devices").createIndexes([
      { key: { deviceId: 1 }, unique: true },
      { key: { householdId: 1 } },
    ]);

    // Telemetry Ingestion (Idempotent)
    await db.collection("samples").createIndexes([
      { key: { deviceId: 1, seq: 1 }, unique: true },
      { key: { dogId: 1, capturedAt: -1 } },
      { key: { householdId: 1, capturedAt: -1 } },
      {
        key: { householdId: 1, capturedAt: -1 },
        partialFilterExpression: { "attribution.status": { $in: ["unassigned", "suggested"] } },
        name: "attribution_review_queue",
      },
    ]);

    // Audit Trail
    await db.collection("attributionEvents").createIndex({ sampleId: 1, timestamp: -1 });

    console.log("Technical Registry Synchronization Complete.");
    process.exit(0);
  } catch (error) {
    console.error("Registry Synchronization Failed:", error);
    process.exit(1);
  }
})();
