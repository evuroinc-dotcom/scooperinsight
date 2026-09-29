import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase-admin';

/**
 * EVURO INC — Device Registration
 * Securely links hardware to account registries using Admin SDK.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { deviceId, uid, model, firmwareVersion } = body;

    if (!deviceId || !uid || !model) {
      return NextResponse.json({ error: "deviceId, uid and model are required" }, { status: 400 });
    }

    const db = adminDb();
    
    await db.collection('devices').doc(deviceId).set({
      deviceId,
      uid,
      model,
      firmwareVersion: firmwareVersion || "1.0.0",
      registeredAt: Date.now().toString(),
      status: "active",
      ownerId: uid
    });

    return NextResponse.json({ ok: true, deviceId }, { status: 201 });

  } catch (error: any) {
    console.error('Device Registration Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}