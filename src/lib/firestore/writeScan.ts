import { getFirestore, doc, setDoc, serverTimestamp, Timestamp } from "firebase/firestore";
import type { BLEScanPacket } from "../ble/scanCapture";

export interface ScanWriteResult {
  scanId:      string;
  scanPath:    string;
  writtenAt:   Date;
}

/**
 * Writes the raw scan packet to Firestore using setDoc to ensure the 
 * document ID matches the payload 'id' field, satisfying strict security rules.
 */
export async function writeScanToFirestore(
  userId:        string,
  petId:         string,
  packet:        BLEScanPacket,
  walkSessionId: string | null = null,
): Promise<ScanWriteResult> {
  const db = getFirestore();
  const scanId = `scan_${Date.now()}`;
  const scanRef = doc(db, "users", userId, "pets", petId, "scans", scanId);

  // Payload must include 'id' and 'petId' to satisfy security rules:
  // allow create: if isOwner(userId) && hasValidScanData(petId, scanId)
  const payload = {
    id:             scanId,
    petId:          petId,
    spectralMatrix: packet.spectralMatrix,   // 128-band NIR data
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
  };

  await setDoc(scanRef, payload);

  return {
    scanId,
    scanPath:  scanRef.path,
    writtenAt: new Date(),
  };
}
