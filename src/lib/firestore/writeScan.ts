import { getFirestore, collection, addDoc, serverTimestamp, Timestamp } from "firebase/firestore";
import type { BLEScanPacket } from "../ble/scanCapture";

export interface ScanWriteResult {
  scanId:      string;
  scanPath:    string;
  writtenAt:   Date;
}

/**
 * Writes the raw scan packet to Firestore to trigger the insight generation flow.
 */
export async function writeScanToFirestore(
  userId:        string,
  petId:         string,
  packet:        BLEScanPacket,
  walkSessionId: string | null = null,
): Promise<ScanWriteResult> {
  const db = getFirestore();
  const scansRef = collection(db, "users", userId, "pets", petId, "scans");

  const docRef = await addDoc(scansRef, {
    spectralMatrix: packet.spectralMatrix,
    deviceId:       packet.deviceId,
    modelVersion:   packet.modelVersion,
    ambientTemp:    packet.ambientTemp,
    bagLotId:       packet.bagLotId,
    walkSessionId,
    timestamp:   serverTimestamp(),
    capturedAt:  Timestamp.fromDate(packet.capturedAt),
    processed:       false,
    insightId:       null,
    processedAt:     null,
    flagged:         null,
    processingError: null,
  });

  return {
    scanId:    docRef.id,
    scanPath:  docRef.path,
    writtenAt: new Date(),
  };
}
