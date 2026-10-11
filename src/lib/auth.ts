import { getAdminApp } from '@/lib/firebase-admin';
import { getAuth } from 'firebase-admin/auth';
import { getDb } from '@/lib/mongo';
import jwt from 'jsonwebtoken';

/**
 * EVURO INC — Household Security Orchestrator
 * Verifies Firebase ID tokens and enforces household ownership constraints.
 */
export async function requireHousehold(request: Request, householdId: string) {
  const authHeader = request.headers.get('Authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    return { error: 'UNAUTHORIZED_ACCESS', status: 401 };
  }

  const idToken = authHeader.split('Bearer ')[1];
  
  try {
    const app = getAdminApp();
    const decodedToken = await getAuth(app).verifyIdToken(idToken);
    const uid = decodedToken.uid;

    const db = await getDb();
    const household = await db.collection('households').findOne({
      _id: householdId as any,
      ownerIds: uid
    });

    if (!household) {
      return { error: 'HOUSEHOLD_ACCESS_DENIED', status: 403 };
    }

    return { uid, household, status: 200 };
  } catch (error) {
    console.error('Auth verification failed:', error);
    return { error: 'INVALID_TOKEN', status: 401 };
  }
}

/**
 * Hardware Security: Device Auth
 * Verifies signed tokens from ScooperLeash hardware units.
 */
export async function verifyDeviceToken(token: string) {
  try {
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
