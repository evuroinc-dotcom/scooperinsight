import { getAdminApp } from '@/lib/firebase-admin';
import { getAuth } from "firebase-admin/auth";
import { getDb } from "./mongo";
import jwt from 'jsonwebtoken';

/**
 * EVURO INC — Household Security Orchestrator
 * Verifies Firebase ID tokens and enforces household boundaries.
 */
export async function requireHousehold(req: Request, householdId?: string) {
  getAdminApp();
  const authHeader = req.headers.get("authorization");
  const token = authHeader?.startsWith("Bearer ") ? authHeader.substring(7) : null;

  if (!token) throw new Response("Unauthorized", { status: 401 });

  try {
    const { uid } = await getAuth().verifyIdToken(token);
    const db = await getDb();
    
    if (householdId) {
      const hh = await db.collection("households").findOne({
        _id: householdId as any, // Standardizing on string IDs for prototype
        ownerIds: uid,
      });
      if (!hh) throw new Response("Forbidden", { status: 403 });
      return { uid, db, hh };
    }

    return { uid, db };
  } catch (error) {
    throw new Response("Unauthorized", { status: 401 });
  }
}

/**
 * Hardware Security: Device Auth
 * Verifies signed tokens from ScooperLeash hardware units.
 */
export async function verifyDeviceToken(token: string) {
  try {
    const secret = process.env.DEVICE_SECRET || "SCOOPER_SECRET_PROT_V4";
    const decoded = jwt.verify(token, secret) as { deviceId: string };
    const db = await getDb();
    
    const device = await db.collection('devices').findOne({ deviceId: decoded.deviceId });
    if (!device) return null;
    
    return { deviceId: decoded.deviceId, householdId: device.householdId };
  } catch (err) {
    return null;
  }
}
