import { MongoClient, Db } from "mongodb";

/**
 * EVURO INC — MongoDB Registry Connector
 * Implements a cached promise singleton for high-performance telemetry ingestion.
 */
const g = globalThis as unknown as { _mongo?: Promise<MongoClient> };

export async function getDb(): Promise<Db> {
  if (!g._mongo) {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is not defined in environment variables.");
    }
    const client = new MongoClient(process.env.MONGODB_URI, {
      maxPoolSize: 5,
      serverSelectionTimeoutMS: 5000,
    });
    g._mongo = client.connect();
  }
  return (await g._mongo).db(process.env.MONGODB_DB || "scooperinsight");
}
