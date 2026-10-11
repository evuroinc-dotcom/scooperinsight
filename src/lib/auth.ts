import { getAdminApp } from '@/lib/firebase-admin';
import { getAuth } from "firebase-admin/auth";
import { getDb } from "./mongo";
import { ObjectId } from "mongodb";
import jwt from 'jsonwebtoken';

/**
 * EVURO INC — Household Security Orchestrator
 * Verifies Firebase ID tokens and enforces household ownership constraints.
 */
export async function requireHousehold(req: Request, householdId: string) {
  // Ensure Firebase Admin is initialized
  getAdminApp();

  const token = req.headers.get("authorization")?.replace("Bearer ", "");
  if (!token) throw new Response("Unauthorized", { status: 401 });

  const { uid } = await getAuth().verifyIdToken(token);
  const db = await getDb();
  const hh = await db.collection("households").findOne({
    _id: new ObjectId(householdId),
    ownerIds: uid,
  });

  if (!hh) throw new Response("Forbidden", { status: 403 });

  return { uid, db, hh };
}

/**
 * Hardware Security: Device Auth
 * Verifies signed tokens from ScooperLeash hardware units.
 */
export async function verifyDeviceToken(token: string) {
  try {
    // Ensure Firebase Admin is initialized
    getAdminApp();

    // DEVICE_SECRET is a server-side only environment variable
    const decoded = jwt.verify(token, process.env.DEVICE_SECRET!) as { deviceId: string };
    const db = await getDb();
    const scooper = await db.collection('scoopers').findOne({ deviceId: decoded.deviceId });
    
    if (!scooper) throw new Error('Device not registered in registry.');
    
    return { deviceId: decoded.deviceId, householdId: scooper.householdId };
  } catch (err) {
    console.error('Hardware handshake failed:', err);
    return null;
  }
}
