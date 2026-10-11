import { MongoClient, Db } from 'mongodb';

/**
 * EVURO INC — MongoDB Atlas Client Singleton
 * Optimized for serverless/edge execution on Firebase App Hosting.
 * Uses connection pooling and cached promises to minimize latency.
 */

if (!process.env.MONGODB_URI) {
  throw new Error('MONGODB_URI is not defined in environment secrets.');
}

const uri = process.env.MONGODB_URI;
const options = {
  maxPoolSize: 5,
  connectTimeoutMS: 10000,
};

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

if (process.env.NODE_ENV === 'development') {
  let globalWithMongo = global as typeof globalThis & {
    _mongoClientPromise?: Promise<MongoClient>;
  };

  if (!globalWithMongo._mongoClientPromise) {
    client = new MongoClient(uri, options);
    globalWithMongo._mongoClientPromise = client.connect();
  }
  clientPromise = globalWithMongo._mongoClientPromise;
} else {
  client = new MongoClient(uri, options);
  clientPromise = client.connect();
}

export async function getDb(): Promise<Db> {
  const conn = await clientPromise;
  return conn.db('scooperinsight');
}

export default clientPromise;
