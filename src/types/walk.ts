
export interface Walk {
  householdId?: string;
  walkerId?: string;
  timestamp: string; // ISO 8601
  hydrationStatus: 'amber' | 'clear' | 'dark' | string;
  humanHeartRate?: number;
  petHeartRate: number;
  signals: {
    carbohydrate: number[];
    protein: number[];
    oxygen: number[];
    nitrogen: number[];
  };
}
