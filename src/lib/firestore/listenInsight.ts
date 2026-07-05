import { getFirestore, collection, query, onSnapshot, limit, orderBy } from "firebase/firestore";

export type HydrationStatus = "optimal" | "monitor" | "deficient";
export type DigestionStatus = "well"    | "irregular" | "flag";

export interface LiveInsight {
  id:           string;
  scanId:       string;
  overallStatus: "HEALTHY" | "MONITOR" | "URGENT";
  summary:      string;
  recommendations: string[];
  wellnessScore: number;
  
  // Root-level Nutrition fields
  dietarySummary: string;
  macroPercentages: {
    protein: number;
    fat: number;
    carbs: number;
  };
  dailyCaloriesTarget: number;
  restrictedIngredients: string[];
  
  confidence:   number;
  generatedAt:  string;
}

/**
 * Listens for the newly generated nutrition insight and calls the callback
 * as soon as the Cloud Function writes it to Firestore.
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
  // Using the secure hierarchical path as defined in production worker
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
