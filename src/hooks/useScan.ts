'use client';

import { useState, useCallback, useRef } from "react";
import { getAuth }                       from "firebase/auth";
import { captureScanFromDevice }         from "@/lib/ble/scanCapture";
import { writeScanToFirestore }          from "@/lib/firestore/writeScan";
import { listenForInsight }              from "@/lib/firestore/listenInsight";
import { attributeSample }              from "@/app/actions/attribution-actions";
import type { LiveInsight }              from "@/lib/firestore/listenInsight";

export type ScanPhase =
  | "idle"
  | "connecting"
  | "scanning"
  | "uploading"
  | "attributing"    // New stage for identity matching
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
 * to real-time Cloud AI insight delivery.
 */
export function useScan(petId: string | null = null) {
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
      tick("error", { error: "Security synchronization required." });
      return;
    }
    
    startTime.current = Date.now();
    tick("connecting");

    try {
      const packet = await captureScanFromDevice();
      tick("uploading");

      const { scanId } = await writeScanToFirestore(userId, petId, packet, walkSessionId);
      
      tick("attributing", { scanId });
      await attributeSample(userId, scanId);

      tick("processing", { scanId });
      unsubRef.current = listenForInsight(
        userId,
        petId || 'unassigned', // Listen at user level if pet unknown
        scanId,
        (insight) => tick("done", { insight, scanId }),
        (err)     => tick("error", { error: err.message }),
      );

    } catch (err: any) {
      console.error("Pipeline Error:", err);
      tick("error", { error: err?.message ?? "Hardware synchronization failed." });
    }
  }, [petId, auth]);

  const reset = useCallback(() => {
    unsubRef.current?.();
    setState({ phase:"idle", insight:null, error:null, scanId:null, elapsedMs:0 });
  }, []);

  return { state, scan, reset };
}
