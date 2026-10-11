import { MongoClient, Db } from "mongodb";

const g = globalThis as unknown as { _mongo?: Promise<MongoClient> };

export async function getDb(): Promise<Db> {
  if (!g._mongo) {
    g._mongo = new MongoClient(process.env.MONGODB_URI!, {
      maxPoolSize: 5,
      serverSelectionTimeoutMS: 5000,
    }).connect();
  }
  return (await g._mongo).db(process.env.MONGODB_DB);
}
