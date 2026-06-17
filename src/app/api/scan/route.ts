
import { NextResponse } from 'next/server';
import { getFirestore } from 'firebase-admin/firestore';
import { initializeApp, getApps, cert } from 'firebase-admin/app';

// Note: In a production environment, use environment variables for service account
// This mirrors the logic of the provided Cloudflare Worker
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { deviceId, uid, hydration, snr, r2, timestamp } = body;

    if (!deviceId || !uid) {
      return NextResponse.json({ error: "deviceId and uid are required" }, { status: 400 });
    }

    // This logic simulates the server-side processing of NIR spectral packets
    // In a production Next.js app, we use the standard Firebase SDK or Admin SDK
    const db = getFirestore();
    const scanId = `${deviceId}_${timestamp || Date.now()}`;
    const now = Date.now().toString();

    const scanData = {
      deviceId,
      uid,
      hydration: hydration?.toString() || "0",
      snr: snr?.toString() || "0",
      r2: r2?.toString() || "0",
      timestamp: (timestamp || Date.now()).toString(),
      source: "scooperleash",
      processedAt: now
    };

    // 1. Record the raw scan
    await db.collection('scans').doc(scanId).set(scanData);

    // 2. Update the pet's hydration index
    await db.collection('pets').doc(uid).collection('metrics').doc('hydration').set({
      latest: hydration?.toString() || "0",
      deviceId,
      updatedAt: now
    }, { merge: true });

    // 3. Autonomous Insurance Evaluation
    let insuranceSignal = "pending";
    if (snr > 20 && r2 > 0.85) {
      insuranceSignal = "qualified";
      await db.collection('insurance_signals').doc(uid).set({
        uid,
        qualified: true,
        hydration: hydration?.toString(),
        deviceId,
        evaluatedAt: now,
        tier: parseFloat(hydration) > 0.75 ? "premium" : "standard"
      });
    }

    return NextResponse.json({ ok: true, scanId, insuranceSignal }, { status: 201 });

  } catch (error: any) {
    console.error('Scan API Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
