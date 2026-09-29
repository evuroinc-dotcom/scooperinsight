import * as admin from 'firebase-admin';

/**
 * ScooperInsight ® — Admin SDK Initializer
 * Ensures the Firebase Admin SDK is initialized exactly once 
 * per server instance for secure backend operations.
 */
export function getAdminApp() {
  if (admin.apps.length > 0) {
    return admin.app();
  }

  return admin.initializeApp({
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "studio-9843037033-ce692",
    // In local development, the SDK uses Application Default Credentials or the Emulator
  });
}

export const adminDb = () => getAdminApp().firestore();