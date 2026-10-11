import { MongoClient } from 'mongodb';

async function createIndexes() {
  const uri = process.env.MONGODB_URI!;
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db('scooperinsight');

    console.log('Synchronizing Technical Indices...');

    // Households
    await db.collection('households').createIndex({ ownerIds: 1 });

    // Dogs
    await db.collection('dogs').createIndex({ householdId: 1 });
    await db.collection('dogs').createIndex({ bleTagId: 1 });

    // Samples
    await db.collection('samples').createIndex({ householdId: 1, createdAt: -1 });
    await db.collection('samples').createIndex({ dogId: 1, createdAt: -1 });
    await db.collection('samples').createIndex({ 'attribution.status': 1 });

    // Devices
    await db.collection('scoopers').createIndex({ deviceId: 1 }, { unique: true });

    console.log('Indices validated and active.');
  } finally {
    await client.close();
  }
}

createIndexes();
