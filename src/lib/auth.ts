import { getAdminApp } from '@/lib/firebase-admin';
import { getAuth } from "firebase-admin/auth";
import { getDb } from "./mongo";
import { ObjectId } from "mongodb";
import jwt from 'jsonwebtoken';

/**
 * EVURO INC — Household Security Orchestrator
 * Verifies Firebase ID tokens and enforces household ownership constraints.
 * Throws a Response object for early bailing in Next.js route handlers.
 */
export async function requireHousehold(req: Request, householdId: string) {
  getAdminApp(); // Ensure Admin SDK is active

  const authHeader = req.headers.get("authorization");
  const token = authHeader?.startsWith("Bearer ") ? authHeader.substring(7) : null;

  if (!token) throw new Response("Unauthorized", { status: 401 });

  try {
    const { uid } = await getAuth().verifyIdToken(token);
    const db = await getDb();
    
    const hh = await db.collection("households").findOne({
      _id: new ObjectId(householdId),
      ownerIds: uid,
    });

    if (!hh) throw new Response("Forbidden", { status: 403 });

    return { uid, db, hh };
  } catch (error) {
    console.error("Auth verification failed:", error);
    throw new Response("Unauthorized", { status: 401 });
  }
}

/**
 * Hardware Security: Device Auth
 * Verifies signed tokens from ScooperLeash hardware units.
 */
export async function verifyDeviceToken(token: string) {
  try {
    const secret = process.env.DEVICE_SECRET;
    if (!secret) throw new Error("DEVICE_SECRET not configured.");

    const decoded = jwt.verify(token, secret) as { deviceId: string };
    const db = await getDb();
    
    const scooper = await db.collection('scoopers').findOne({ deviceId: decoded.deviceId });
    if (!scooper) throw new Error('Device not registered in registry.');
    
    return { deviceId: decoded.deviceId, householdId: scooper.householdId };
  } catch (err) {
    console.error('Hardware handshake failed:', err);
    return null;
  }
}
