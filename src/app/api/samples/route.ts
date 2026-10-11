import { NextResponse } from 'next/server';
import { getDb } from '@/lib/mongo';
import { verifyDeviceToken } from '@/lib/auth';
import { attributeSample } from '@/lib/attribute';

/**
 * EVURO INC — Sample Ingestion Protocol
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
      spectralMatrix: body.spectralMatrix,
      bleTagId: body.bleTagId,
      ambientTemp: body.ambientTemp,
      capturedAt: new Date(body.capturedAt),
      processed: false,
      dogId: null,
      attribution: { status: 'unassigned', confidence: 0 },
      createdAt: new Date()
    };

    const result = await db.collection('samples').insertOne(sample);
    
    // Fire-and-forget attribution logic
    attributeSample(result.insertedId.toString());

    return NextResponse.json({ ok: true, id: result.insertedId }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'INGESTION_FAILED' }, { status: 500 });
  }
}
