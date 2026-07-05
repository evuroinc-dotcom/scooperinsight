'use client';

import { useState, useCallback, useRef } from "react";
import { useUser }                       from "@/firebase";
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

/**
 * Orchestrates the full telemetry bridge from Web Bluetooth hardware capture
 * to real-time Cloud AI insight delivery with robust security error handling.
 */
export function useScan(petId: string) {
  const { user } = useUser();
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
    const userId = user?.uid;
    if (!userId) {
      tick("error", { error: "Security synchronization in progress... Please ensure your session is active." });
      return;
    }
    
    startTime.current = Date.now();
    tick("connecting");

    try {
      // 1. Capture 128-band NIR matrix from hardware
      const packet = await captureScanFromDevice();
      tick("uploading");

      // 2. Ingest to Firestore with robust error catching
      let scanResult;
      try {
        scanResult = await writeScanToFirestore(userId, petId, packet, walkSessionId);
      } catch (writeError: any) {
        if (writeError.code === "permission-denied") {
          throw new Error("Security Validation Failed: Your data packet violated platform integrity rules. Please check your account state.");
        }
        throw writeError;
      }
      
      const { scanId } = scanResult;
      tick("processing", { scanId });

      // 3. Listen for AI Insight
      unsubRef.current = listenForInsight(
        userId,
        petId,
        scanId,
        (insight) => tick("done", { insight, scanId }),
        (err)     => tick("error", { error: err.message }),
      );

    } catch (err: any) {
      console.error("Pipeline Error:", err);
      tick("error", { error: err?.message ?? "Hardware synchronization failed." });
    }
  }, [petId, user]);

  const reset = useCallback(() => {
    unsubRef.current?.();
    setState({ phase:"idle", insight:null, error:null, scanId:null, elapsedMs:0 });
  }, []);

  return { state, scan, reset };
}
