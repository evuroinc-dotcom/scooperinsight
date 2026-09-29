import { getFirestore, collection, query, onSnapshot, limit, orderBy, Timestamp } from "firebase/firestore";

export type HydrationStatus = "optimal" | "monitor" | "deficient";
export type DigestionStatus = "well"    | "irregular" | "flag";

export interface LiveInsight {
  id:           string;
  scanId:       string;
  tier:         string;
  
  // Production Narratives
  headline:           string;
  hydrationNarrative: string | null;
  digestionNarrative: string | null;
  nutrientNarrative:  string | null;
  rxNarrative:        string | null;
  actionItems:        string[];
  vetRecommended:     boolean;
  wellnessScore:      number;
  geminiConfidence:   string;

  // High-fidelity Metrics
  hydration: {
    status:   HydrationStatus;
    score:    number;
    waterPct: number;
    trend:    string;
  } | null;
  
  digestion: {
    status:      DigestionStatus;
    score:       number;
    bileAcidPct: number;
    transitScore: number;
  } | null;
  
  nutrients: {
    protein:       number;
    carbohydrates: number;
    fiber:         number;
    nitrogen:      number;
    oxygenation:   number;
    fat:           number;
    moisture:      number;
    rxAbsorption?: number;
  } | null;

  nirConfidence: number;
  flagged:      boolean;
  flagReasons:  string[];
  generatedAt:  Timestamp | string;
  processingMs: number;
}

/**
 * Listens for the newly generated health insight and calls the callback
 * as soon as the Cloud Engine writes it to Firestore.
 */
export function listenForInsight(
  userId:   string,
  petId:    string,
  scanId:   string,
  onResult: (insight: LiveInsight) => void,
  onError:  (err: Error) => void,
  timeoutMs = 30000,
): () => void {
  const db = getFirestore();
  const insightsRef = collection(db, "users", userId, "pets", petId, "scans", scanId, "healthInsights");
  const q = query(insightsRef, orderBy("generatedAt", "desc"), limit(1));

  const timeoutId = setTimeout(() => {
    unsubscribe();
    onError(new Error("Insight generation timed out after 30s. Contact support if the problem persists."));
  }, timeoutMs);

  const unsubscribe = onSnapshot(q, (snapshot) => {
    if (snapshot.empty) return;
    clearTimeout(timeoutId);
    const doc = snapshot.docs[0];
    onResult({ id: doc.id, ...doc.data() } as LiveInsight);
    unsubscribe();
  }, (err) => {
    clearTimeout(timeoutId);
    if (err.code === "permission-denied") {
      onError(new Error("Security Access Denied: Unauthorized to read insight registry."));
    } else {
      onError(err);
    }
  });

  return unsubscribe;
}
