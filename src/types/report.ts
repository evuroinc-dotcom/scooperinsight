
// This type represents the JSON shape for the /pets/:petId/dashboard endpoint

export interface Pet {
  id: string;
  name: string;
  breed: string;
  ageYears: number;
}

export interface DeviceFeatures {
  hydrationTile: boolean;
  nutritionTile: boolean;
  fatigueTile: boolean;
  graphs: boolean;
  aiInsights: boolean;
  pdfReport: boolean;
}

export interface Device {
  deviceId: string;
  plan: 'FREE_PREVIEW' | 'INSIGHTPLUS' | 'INSIGHT_PRO';
  features: DeviceFeatures;
}

export interface Tile {
  score: number;
  status: 'LOW' | 'BALANCED' | 'HIGH' | 'RESTED' | 'NORMAL' | 'HIGH_FATIGUE' | 'UNKNOWN';
}

export interface Tiles {
  hydration: Tile;
  nutrition: Tile;
  fatigue: Tile;
}

export interface GraphPoint {
  t: string; // ISO timestamp
  v: number; // value
}

export interface Graphs {
  hydration: GraphPoint[];
  nutrition: GraphPoint[];
  fatigue: GraphPoint[];
}

export interface Insight {
  id: string;
  type: string;
  message: string;
  createdAt: string; // ISO timestamp
}

export interface DashboardData {
  pet: Pet;
  device: Device;
  tiles: Tiles | null;
  graphs: Graphs | null;
  insights: Insight[];
  scanDate: string;
}
