import { getFirestore, doc, setDoc, serverTimestamp, Timestamp } from "firebase/firestore";
import type { BLEScanPacket } from "../ble/scanCapture";

export interface ScanAttribution {
  status: 'unassigned' | 'suggested' | 'confirmed';
  method: string;
  confidence: number;
  candidates: string[];
  confirmedBy?: string;
  confirmedAt?: string;
}

export interface ScanWriteResult {
  scanId:      string;
  scanPath:    string;
  writtenAt:   Date;
}

/**
 * Writes the raw scan packet to the top-level user scans collection.
 * dogId is now nullable to allow for post-scan attribution.
 */
export async function writeScanToFirestore(
  userId:        string,
  petId:         string | null,
  packet:        BLEScanPacket,
  walkSessionId: string | null = null,
): Promise<ScanWriteResult> {
  const db = getFirestore();
  const scanId = `scan_${Date.now()}`;
  const scanRef = doc(db, "users", userId, "scans", scanId);

  const payload = {
    id:             scanId,
    dogId:          petId, // Nullable
    spectralMatrix: packet.spectralMatrix,
    deviceId:       packet.deviceId,
    bleTagId:       packet.bagLotId, // Reusing bagLotId for BLE tag if present
    modelVersion:   packet.modelVersion,
    ambientTemp:    packet.ambientTemp,
    walkSessionId,
    timestamp:   serverTimestamp(),
    capturedAt:  Timestamp.fromDate(packet.capturedAt),
    processed:       false,
    attribution: {
      status: petId ? 'confirmed' : 'unassigned',
      method: petId ? 'manual_selection' : 'none',
      confidence: petId ? 1.0 : 0,
      candidates: [],
    } as ScanAttribution,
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
