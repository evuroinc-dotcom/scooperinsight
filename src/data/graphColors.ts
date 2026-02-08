
export const SIGNAL_COLORS = {
  carbohydrate: "#FF9F1C", // Solar Orange
  protein: "#3A86FF",      // Electric Blue
  oxygen: "#2EC4B6",       // Vital Green
  nitrogen: "#8338EC"      // Bio Violet
}

export function signalStyle(confidence: number) {
  return {
    borderWidth: confidence > 0.7 ? 2.5 : 1.5,
    opacity: confidence > 0.7 ? 1 : 0.5
  }
}
