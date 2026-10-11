import { getDb } from "../lib/mongo";

(async () => {
  const db = await getDb();
  
  // Households: Geospatial and identity lookups
  await db.collection("households").createIndexes([
    { key: { location: "2dsphere" } },
    { key: { ownerIds: 1 } },
    { key: { "address.zip": 1, "address.town": 1 } },
  ]);

  // Dogs: Breed tracking, identity tags, and status
  await db.collection("dogs").createIndexes([
    { key: { householdId: 1, isActive: 1 } },
    { key: { breed: 1, birthDate: 1 } },
    { key: { microchip: 1 }, unique: true, sparse: true },
    { key: { bleTagId: 1 }, unique: true, sparse: true },
  ]);

  // Scoopers: Hardware unit registry
  await db.collection("scoopers").createIndexes([
    { key: { deviceId: 1 }, unique: true },
    { key: { householdId: 1 } },
    { key: { status: 1, lastSeenAt: -1 } },
  ]);

  // Samples: High-fidelity telemetry, geospatial logs, and attribution queue
  await db.collection("samples").createIndexes([
    { key: { dogId: 1, collectedAt: -1 } },
    { key: { householdId: 1, collectedAt: -1 } },
    { key: { scooperId: 1, collectedAt: -1 } },
    { key: { location: "2dsphere" } },
    { key: { walkId: 1 }, sparse: true },
    {
      key: { householdId: 1, collectedAt: -1 },
      partialFilterExpression: { "attribution.status": { $in: ["pending", "suggested"] } },
      name: "attribution_review_queue",
    },
  ]);

  // Walks: Temporal session tracking
  await db.collection("walks").createIndexes([
    { key: { householdId: 1, startedAt: -1 } },
    { key: { dogIds: 1, startedAt: -1 } },
  ]);

  // Health Reports: Clinical period tracking and deduplication
  await db.collection("healthReports").createIndexes([
    { key: { dogId: 1, type: 1, "period.to": -1 } },
    { key: { householdId: 1, "period.to": -1 } },
    { key: { dogId: 1, type: 1, "period.from": 1, "period.to": 1 }, unique: true },
  ]);

  // Attribution Events: Identity audit log
  await db.collection("attributionEvents").createIndex({ sampleId: 1, timestamp: -1 });

  console.log("indexes ready");
  process.exit(0);
})();
