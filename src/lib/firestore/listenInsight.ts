import { getFirestore, collection, query, onSnapshot, limit, orderBy } from "firebase/firestore";

export interface LiveInsight {
  id:           string;
  scanId:       string;
  overallStatus: "HEALTHY" | "MONITOR" | "URGENT";
  summary:      string;
  recommendations: string[];
  wellnessScore: number;
  
  // Root-level Nutrition fields aligned with onScanCreatedWorker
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
  // Secure hierarchical path matches production rules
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
    // Explicitly handle permission errors in the listener as well
    if (err.code === "permission-denied") {
      onError(new Error("Security Access Denied: Unauthorized to read insight registry."));
    } else {
      onError(err);
    }
  });

  return unsubscribe;
}
