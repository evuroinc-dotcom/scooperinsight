import { getAdminApp } from '@/lib/firebase-admin';
import { getAuth } from "firebase-admin/auth";
import { getDb } from "./mongo";
import jwt from 'jsonwebtoken';
import { ObjectId } from "mongodb";

export async function requireAccount(req: Request) {
  getAdminApp();
  const token = req.headers.get("authorization")?.replace("Bearer ", "");
  if (!token) throw new Response("Unauthorized", { status: 401 });

  try {
    const { uid } = await getAuth().verifyIdToken(token);
    const db = await getDb();
    const account = await db.collection("accounts").findOne({ ownerIds: uid });
    if (!account) throw new Response("No account found", { status: 404 });
    
    return { uid, db, account, accountId: account._id };
  } catch (error) {
    throw new Response("Unauthorized", { status: 401 });
  }
}

export async function requireHousehold(req: Request, householdId?: string) {
  const { uid, db, account } = await requireAccount(req);
  
  if (account.type !== 'household') throw new Response("Forbidden", { status: 403 });
  
  if (householdId) {
    const hh = await db.collection("households").findOne({
      _id: new ObjectId(householdId),
      ownerIds: uid,
    });
    if (!hh) throw new Response("Forbidden", { status: 403 });
    return { uid, db, hh, accountId: account._id };
  }

  return { uid, db, accountId: account._id };
}

export async function verifyDeviceToken(token: string) {
  try {
    const secret = process.env.DEVICE_SECRET || "SCOOPER_SECRET_PROT_V4";
    const decoded = jwt.verify(token, secret) as { deviceId: string };
    const db = await getDb();
    
    const device = await db.collection('devices').findOne({ deviceId: decoded.deviceId });
    if (!device) return null;
    
    return { deviceId: decoded.deviceId, accountId: device.accountId };
  } catch (err) {
    return null;
  }
}
