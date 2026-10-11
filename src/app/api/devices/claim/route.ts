import { NextResponse } from 'next/server';
import { getDb } from '@/lib/mongo';
import { requireHousehold } from '@/lib/auth';

/**
 * EVURO INC — Device Activation Protocol
 * Binds a hardware unit to a household registry via claim code.
 */
export async function POST(request: Request) {
  try {
    const { uid, db } = await requireHousehold(request);
    const { claimCode, householdId } = await request.json();

    if (!claimCode || !householdId) {
      return NextResponse.json({ error: 'MISSING_PARAMS' }, { status: 400 });
    }

    // Standard prototype: claimCode is just the deviceId for now
    const device = await db.collection('devices').findOne({ deviceId: claimCode });

    if (!device) {
      return NextResponse.json({ error: 'DEVICE_NOT_FOUND' }, { status: 404 });
    }

    if (device.status === 'claimed') {
      return NextResponse.json({ error: 'DEVICE_ALREADY_CLAIMED' }, { status: 409 });
    }

    await db.collection('devices').updateOne({ deviceId: claimCode }, {
      $set: {
        householdId,
        status: 'claimed',
        claimedBy: uid,
        claimedAt: new Date()
      }
    });

    return NextResponse.json({ ok: true });
  } catch (error: any) {
    if (error instanceof Response) return error;
    return NextResponse.json({ error: 'INTERNAL_ERROR' }, { status: 500 });
  }
}
