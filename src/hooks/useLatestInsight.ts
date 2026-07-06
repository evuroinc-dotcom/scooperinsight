'use client';

import { useState, useEffect } from 'react';
import { collection, query, orderBy, limit, onSnapshot, getFirestore, DocumentData } from 'firebase/firestore';
import { useFirebase } from '@/firebase/provider';
import type { LiveInsight } from '@/lib/firestore/listenInsight';

/**
 * EVURO INC — Production Insight Listener
 * Implements a nested real-time observer:
 * 1. Watches for the most recent scan ID
 * 2. Watches for the associated AI healthInsight sub-document
 */
export function useLatestInsight(petId: string | null) {
  const { user, firestore } = useFirebase();
  const [insight, setInsight] = useState<LiveInsight | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || !petId) {
      setLoading(false);
      return;
    }

    setLoading(true);

    // Step 1: Listen to the most recent scan metadata
    const scansRef = collection(firestore, "users", user.uid, "pets", petId, "scans");
    const scansQuery = query(scansRef, orderBy("timestamp", "desc"), limit(1));

    const unsubscribeScans = onSnapshot(scansQuery, (scanSnap) => {
      if (scanSnap.empty) {
        setInsight(null);
        setLoading(false);
        return;
      }

      const latestScanId = scanSnap.docs[0].id;

      // Step 2: Listen for the specific health insight produced by the Cloud Function
      const insightsRef = collection(
        firestore, 
        "users", user.uid, 
        "pets", petId, 
        "scans", latestScanId, 
        "healthInsights"
      );
      const insightsQuery = query(insightsRef, orderBy("generatedAt", "desc"), limit(1));

      const unsubscribeInsights = onSnapshot(insightsQuery, (insightSnap) => {
        if (!insightSnap.empty) {
          const data = insightSnap.docs[0].data() as LiveInsight;
          setInsight({ ...data, id: insightSnap.docs[0].id });
        }
        setLoading(false);
      }, (err) => {
        console.error("Insight listener failed:", err);
        setLoading(false);
      });

      return () => unsubscribeInsights();
    }, (err) => {
      console.error("Scan listener failed:", err);
      setLoading(false);
    });

    return () => unsubscribeScans();
  }, [user, petId, firestore]);

  return { insight, loading };
}
