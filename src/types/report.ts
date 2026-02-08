
import type { Household } from './household';
import type { Walk } from './walk';

export type Report = {
  overallStatus: string;
  healthScore: number;
  hydrationAnalysis: string;
  heartRateAnalysis: string;
  carbohydrateAnalysis: string;
  proteinAnalysis: string;
  oxygenAnalysis: string;
  nitrogenAnalysis: string;
  narrativeSummary: string;
};

export type FullReportData = Report & Walk & Household & {
    historicalData: { date: string; healthScore: number }[];
    averageSignals: {
        carbohydrate: number;
        protein: number;
        oxygen: number;
        nitrogen: number;
    };
    scanDate: string;
};
