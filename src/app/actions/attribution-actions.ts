'use server';

import { adminDb } from '@/lib/firebase-admin';
import { attributeSampleFlow } from '@/ai/flows/attribute-sample';
import { FieldValue } from 'firebase-admin/firestore';

export async function attributeSample(userId: string, scanId: string) {
  try {
    const result = await attributeSampleFlow({ userId, scanId });
    const db = adminDb();
    
    await db.collection('users').doc(userId).collection('scans').doc(scanId).update({
      'attribution.status': result.status,
      'attribution.method': result.method,
      'attribution.confidence': result.confidence,
      'attribution.candidates': result.candidates,
      dogId: result.status === 'confirmed' ? result.candidates[0].dogId : null
    });

    return { success: true, result };
  } catch (error) {
    console.error("Attribution failed:", error);
    return { success: false, error: "Identity engine failed to attribute sample." };
  }
}

export async function confirmAttribution(userId: string, scanId: string, dogId: string, actor: string = 'user') {
  const db = adminDb();
  const scanRef = db.collection('users').doc(userId).collection('scans').doc(scanId);
  const dogRef = db.collection('users').doc(userId).collection('pets').doc(dogId);
  
  const scanSnap = await scanRef.get();
  const dogSnap = await dogRef.get();
  
  if (!scanSnap.exists || !dogSnap.exists) return { success: false, error: "Records missing" };
  
  const scanData = scanSnap.data()!;
  const dogData = dogSnap.data()!;
  const prevDogId = scanData.dogId;
  const spectral = scanData.spectralMatrix as number[];

  // 1. Update Scan
  await scanRef.update({
    dogId,
    'attribution.status': 'confirmed',
    'attribution.confirmedBy': actor,
    'attribution.confirmedAt': FieldValue.serverTimestamp(),
  });

  // 2. Attribution Event
  await db.collection('attributionEvents').add({
    sampleId: scanId,
    householdId: userId,
    assignedDogId: dogId,
    previousDogId: prevDogId,
    method: 'user_confirmation',
    confidence: 1.0,
    actor,
    timestamp: FieldValue.serverTimestamp()
  });

  // 3. Update Dog Fingerprint & Cadence (EMA)
  const alpha = 0.2; // Learning rate
  let newCentroid = [...(dogData.fingerprint?.centroid || spectral)];
  let newCovariance = [...(dogData.fingerprint?.covariance || [])];

  if (!dogData.fingerprint) {
    newCentroid = spectral;
    newCovariance = Array(128).fill(0).map((_, i) => {
      const row = Array(128).fill(0);
      row[i] = 0.05; // Initial identity variance
      return row;
    });
  } else {
    for (let i = 0; i < 128; i++) {
      newCentroid[i] = (1 - alpha) * newCentroid[i] + alpha * spectral[i];
      // Update diagonal variance
      newCovariance[i][i] = (1 - alpha) * newCovariance[i][i] + alpha * Math.pow(spectral[i] - newCentroid[i], 2);
    }
  }

  // Update Cadence
  let newCadence = { ...(dogData.cadence || { meanIntervalHours: 12, sdHours: 4 }) };
  if (dogData.lastScanAt) {
    const hours = (Date.now() - dogData.lastScanAt.toMillis()) / 3600000;
    newCadence.meanIntervalHours = (1 - alpha) * newCadence.meanIntervalHours + alpha * hours;
  }

  await dogRef.update({
    fingerprint: {
      centroid: newCentroid,
      covariance: newCovariance,
      nSamples: (dogData.fingerprint?.nSamples || 0) + 1,
      updatedAt: FieldValue.serverTimestamp()
    },
    cadence: newCadence,
    lastScanAt: FieldValue.serverTimestamp()
  });

  return { success: true };
}
