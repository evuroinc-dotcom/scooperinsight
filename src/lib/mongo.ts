import { MongoClient, Db } from "mongodb";

const g = globalThis as unknown as { _mongo?: Promise<MongoClient> };

/**
 * EVURO INC — MongoDB Registry Connector
 * Implements a cached singleton pattern for high-performance telemetry ingestion
 * on Firebase App Hosting.
 */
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
