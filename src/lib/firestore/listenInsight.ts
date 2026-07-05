import { getFirestore, collection, query, onSnapshot, limit, orderBy, Timestamp } from "firebase/firestore";

export type HydrationStatus = "optimal" | "monitor" | "deficient";
export type DigestionStatus = "well"    | "irregular" | "flag";

export interface LiveInsight {
  id:           string;
  scanId:       string;
  tier:         string;
  scoopCount:   number;
  overallStatus: "HEALTHY" | "MONITOR" | "URGENT";
  summary:      string;
  recommendations: string[];
  wellnessScore: number;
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
  } | null;
  nutrition?: {
    dietarySummary: string;
    macroPercentages: {
      protein: number;
      fat: number;
      carbs: number;
    };
    nutritionFactsSummary: {
      dailyCaloriesTarget: number;
      restrictedIngredients: string[];
      keyVitaminsAndMinerals: string[];
    };
  };
  confidence:   number;
  flagged:      boolean;
  flagReasons:  string[];
  generatedAt:  Timestamp;
  processingMs: number;
}

/**
 * Listens for the backend to write a health insight document.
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
    onError(new Error("Insight generation timed out after 30s."));
  }, timeoutMs);

  const unsubscribe = onSnapshot(q, (snapshot) => {
    if (snapshot.empty) return;
    clearTimeout(timeoutId);
    const doc = snapshot.docs[0];
    onResult({ id: doc.id, ...doc.data() } as LiveInsight);
    unsubscribe();
  }, (err) => {
    clearTimeout(timeoutId);
    onError(err);
  });

  return unsubscribe;
}
