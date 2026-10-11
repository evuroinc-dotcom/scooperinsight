import { NextResponse } from 'next/server';
import { getDb } from '@/lib/mongo';
import { verifyDeviceToken } from '@/lib/auth';
import { attributeSample } from '@/lib/attribute';

/**
 * EVURO INC — Hardware Ingestion Protocol
 * Secure gateway for ScooperLeash hardware telemetry.
 */
export async function POST(request: Request) {
  const token = request.headers.get('X-Device-Token');
  if (!token) return NextResponse.json({ error: 'DEVICE_UNAUTHORIZED' }, { status: 401 });

  const deviceAuth = await verifyDeviceToken(token);
  if (!deviceAuth) return NextResponse.json({ error: 'INVALID_DEVICE_TOKEN' }, { status: 401 });

  try {
    const body = await request.json();
    const db = await getDb();
    
    const sample = {
      householdId: deviceAuth.householdId,
      deviceId: deviceAuth.deviceId,
      spectralMatrix: body.spectralMatrix, // 128-band NIR matrix
      bleTagId: body.bleTagId || null,
      ambientTemp: body.ambientTemp,
      capturedAt: new Date(body.capturedAt || Date.now()),
      processed: false,
      dogId: null, // Initially unassigned
      attribution: { 
        status: 'unassigned', 
        confidence: 0,
        method: 'none',
        candidates: []
      },
      createdAt: new Date()
    };

    const result = await db.collection('samples').insertOne(sample);
    
    // Trigger autonomous Bayesian attribution
    await attributeSample(db, result.insertedId);

    return NextResponse.json({ ok: true, id: result.insertedId }, { status: 201 });
  } catch (error) {
    console.error('Ingestion failure:', error);
    return NextResponse.json({ error: 'INGESTION_FAILED' }, { status: 500 });
  }
}
