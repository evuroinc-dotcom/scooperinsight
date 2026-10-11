'use client';

import { useState, useEffect } from 'react';
import { collection, query, orderBy, limit, onSnapshot, getFirestore, where } from 'firebase/firestore';
import { useFirebase } from '@/firebase/provider';
import type { LiveInsight } from '@/lib/firestore/listenInsight';

/**
 * EVURO INC — Production Insight Listener
 */
export function useLatestInsight(petId: string | null) {
  const { user, firestore } = useFirebase();
  const [insight, setInsight] = useState<LiveInsight | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    setLoading(true);

    // Filter by petId if provided, otherwise show latest attributed scan
    const scansRef = collection(firestore, "users", user.uid, "scans");
    let scansQuery = query(scansRef, orderBy("timestamp", "desc"), limit(1));
    
    if (petId) {
      scansQuery = query(scansRef, where("dogId", "==", petId), orderBy("timestamp", "desc"), limit(1));
    }

    const unsubscribeScans = onSnapshot(scansQuery, (scanSnap) => {
      if (scanSnap.empty) {
        setInsight(null);
        setLoading(false);
        return;
      }

      const latestScan = scanSnap.docs[0].data();
      const latestScanId = scanSnap.docs[0].id;

      // Only show insights from confirmed or suggested scans
      if (latestScan.attribution?.status === 'unassigned' && petId) {
        setInsight(null);
        setLoading(false);
        return;
      }

      // Step 2: Listen for health insights
      const insightsRef = collection(firestore, "users", user.uid, "scans", latestScanId, "healthInsights");
      const insightsQuery = query(insightsRef, orderBy("generatedAt", "desc"), limit(1));

      const unsubscribeInsights = onSnapshot(insightsQuery, (insightSnap) => {
        if (!insightSnap.empty) {
          const data = insightSnap.docs[0].data() as LiveInsight;
          setInsight({ 
            ...data, 
            id: insightSnap.docs[0].id,
            // Pass along confirmation status
            isConfirmed: latestScan.attribution?.status === 'confirmed'
          } as any);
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
