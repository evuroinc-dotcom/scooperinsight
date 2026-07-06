'use client';

import { useState, useCallback, useRef } from "react";
import { getAuth }                       from "firebase/auth";
import { captureScanFromDevice }         from "@/lib/ble/scanCapture";
import { writeScanToFirestore }          from "@/lib/firestore/writeScan";
import { listenForInsight }              from "@/lib/firestore/listenInsight";
import type { LiveInsight }              from "@/lib/firestore/listenInsight";

export type ScanPhase =
  | "idle"
  | "connecting"     // BLE connecting to ScooperLeash
  | "scanning"       // NIR scan in progress
  | "uploading"      // Writing to Firestore
  | "processing"     // Waiting for Cloud AI
  | "done"
  | "error";

export interface ScanState {
  phase:      ScanPhase;
  insight:    LiveInsight | null;
  error:      string | null;
  scanId:     string | null;
  elapsedMs:  number;
}

/**
 * Orchestrates the full telemetry bridge from Web Bluetooth hardware capture
 * to real-time Cloud AI insight delivery.
 */
export function useScan(petId: string) {
  const auth = getAuth();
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
    const userId = auth.currentUser?.uid;
    if (!userId) {
      tick("error", { error: "Security synchronization required. Please refresh the session." });
      return;
    }
    
    startTime.current = Date.now();
    tick("connecting");

    try {
      // 1. Capture 128-band NIR matrix from hardware
      const packet = await captureScanFromDevice();
      tick("uploading");

      // 2. Ingest to Firestore
      const { scanId } = await writeScanToFirestore(userId, petId, packet, walkSessionId);
      tick("processing", { scanId });

      // 3. Listen for AI Insight result
      unsubRef.current = listenForInsight(
        userId,
        petId,
        scanId,
        (insight) => tick("done", { insight, scanId }),
        (err)     => tick("error", { error: err.message }),
      );

    } catch (err: any) {
      console.error("Pipeline Error:", err);
      if (err.code === "permission-denied") {
        tick("error", { error: "Security Validation Failed: Incorrect ID path structure." });
      } else {
        tick("error", { error: err?.message ?? "Hardware synchronization failed." });
      }
    }
  }, [petId, auth]);

  const reset = useCallback(() => {
    unsubRef.current?.();
    setState({ phase:"idle", insight:null, error:null, scanId:null, elapsedMs:0 });
  }, []);

  return { state, scan, reset };
}
