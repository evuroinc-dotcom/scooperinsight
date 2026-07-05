'use client';

import { useState, useCallback, useRef } from "react";
import { getAuth }                       from "firebase/auth";
import { captureScanFromDevice }         from "@/lib/ble/scanCapture";
import { writeScanToFirestore }          from "@/lib/firestore/writeScan";
import { listenForInsight }              from "@/lib/firestore/listenInsight";
import type { LiveInsight }              from "@/lib/firestore/listenInsight";

export type ScanPhase =
  | "idle"
  | "connecting"
  | "scanning"
  | "uploading"
  | "processing"
  | "done"
  | "error";

export interface ScanState {
  phase:      ScanPhase;
  insight:    LiveInsight | null;
  error:      string | null;
  scanId:     string | null;
  elapsedMs:  number;
}

export function useScan(petId: string) {
  const [state, setState] = useState<ScanState>({
    phase:     "idle",
    insight:   null,
    error:     null,
    scanId:    null,
    elapsedMs: 0,
  });

  const startTime = useRef<number>(0);
  const unsubRef  = useRef<(() => void) | null>(null);

  const tick = (phase: ScanPhase, extra: Partial<ScanState> = {}) => {
    setState(s => ({
      ...s,
      phase,
      elapsedMs: startTime.current ? Date.now() - startTime.current : 0,
      ...extra,
    }));
  };

  const scan = useCallback(async (walkSessionId: string | null = null) => {
    const auth = getAuth();
    const userId = auth.currentUser?.uid || "testUser123"; // Fallback for demo
    
    startTime.current = Date.now();
    tick("connecting");

    try {
      // 1. Capture from hardware (BLE requestDevice is user-triggered)
      const packet = await captureScanFromDevice();
      tick("uploading");

      // 2. Ingest to Firestore
      const { scanId } = await writeScanToFirestore(userId, petId, packet, walkSessionId);
      tick("processing", { scanId });

      // 3. Listen for AI Insight (Backend worker writes to subcollection)
      unsubRef.current = listenForInsight(
        userId,
        petId,
        scanId,
        (insight) => tick("done", { insight, scanId }),
        (err)     => tick("error", { error: err.message }),
      );

    } catch (err: any) {
      // Graceful error handling for Web Bluetooth or Firestore
      tick("error", { error: err?.message ?? "Device synchronization failed." });
    }
  }, [petId]);

  const reset = useCallback(() => {
    unsubRef.current?.();
    setState({ phase:"idle", insight:null, error:null, scanId:null, elapsedMs:0 });
  }, []);

  return { state, scan, reset };
}
