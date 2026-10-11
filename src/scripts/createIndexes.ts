import { MongoClient } from 'mongodb';

/**
 * EVURO INC — Technical Registry Indexing
 * Synchronizes MongoDB Atlas indices for low-latency clinical lookups.
 */
async function createIndexes() {
  if (!process.env.MONGODB_URI) {
    console.error('ERROR: MONGODB_URI not set.');
    process.exit(1);
  }

  const client = new MongoClient(process.env.MONGODB_URI);

  try {
    await client.connect();
    const db = client.db('scooperinsight');

    console.log('Synchronizing Technical Indices...');

    // Households: Search by owner
    await db.collection('households').createIndex({ ownerIds: 1 });

    // Dogs: Search by household and BLE identity
    await db.collection('dogs').createIndex({ householdId: 1 });
    await db.collection('dogs').createIndex({ bleTagId: 1 });

    // Samples: Temporal and identity queries
    await db.collection('samples').createIndex({ householdId: 1, createdAt: -1 });
    await db.collection('samples').createIndex({ dogId: 1, createdAt: -1 });
    await db.collection('samples').createIndex({ 'attribution.status': 1 });

    // Devices: Unique global identifiers
    await db.collection('scoopers').createIndex({ deviceId: 1 }, { unique: true });

    // Audit Log: Chronological events
    await db.collection('attributionEvents').createIndex({ householdId: 1, timestamp: -1 });

    console.log('Indices validated and active on Atlas.');
  } catch (err) {
    console.error('Indexing failed:', err);
  } finally {
    await client.close();
  }
}

createIndexes();
