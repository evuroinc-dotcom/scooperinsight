import { NextResponse } from 'next/server';
import { getDb } from '@/lib/mongo';
import { verifyDeviceToken } from '@/lib/auth';
import { attributeSample } from '@/lib/attribute';

/**
 * EVURO INC — Hardware Ingestion Gateway
 * Optimized for idempotent spectral packet handling via device auth.
 */
export async function POST(request: Request) {
  const token = request.headers.get('X-Device-Token');
  if (!token) return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });

  const deviceAuth = await verifyDeviceToken(token);
  if (!deviceAuth) return NextResponse.json({ error: 'INVALID_TOKEN' }, { status: 401 });

  try {
    const body = await request.json();
    const { seq, spectralMatrix, bleTagId, ambientTemp, externalContext } = body;

    if (seq === undefined || !spectralMatrix) {
      return NextResponse.json({ error: 'MALFORMED_PACKET' }, { status: 400 });
    }

    const db = await getDb();
    
    // Idempotent insert based on (deviceId, seq)
    try {
      const sample = {
        householdId: deviceAuth.householdId,
        deviceId: deviceAuth.deviceId,
        seq,
        spectralMatrix,
        bleTagId: bleTagId || null,
        ambientTemp: ambientTemp || 22,
        externalContext: externalContext || null,
        capturedAt: new Date(),
        processed: false,
        dogId: null,
        attribution: { 
          status: 'unassigned', 
          confidence: 0,
          method: 'none',
          candidates: []
        },
        createdAt: new Date()
      };

      const result = await db.collection('samples').insertOne(sample);
      
      // Trigger Background Attribution
      // In production this might be a task queue, here we run inline for the prototype
      await attributeSample(db, result.insertedId);

      return NextResponse.json({ ok: true, id: result.insertedId }, { status: 201 });

    } catch (err: any) {
      if (err.code === 11000) {
        return NextResponse.json({ ok: true, message: 'DUPLICATE_IGNORED' }, { status: 200 });
      }
      throw err;
    }
  } catch (error) {
    console.error('Ingestion failure:', error);
    return NextResponse.json({ error: 'INTERNAL_ERROR' }, { status: 500 });
  }
}
