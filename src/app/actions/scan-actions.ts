'use server';

import { analyzeSpectralScan, type AnalyzeSpectralScanInput } from '@/ai/flows/analyze-spectral-scan';

export async function processScanData(input: AnalyzeSpectralScanInput) {
  try {
    const result = await analyzeSpectralScan(input);
    return { success: true, result };
  } catch (error) {
    console.error("Scan analysis failed:", error);
    return { success: false, error: "Analysis engine failed to process spectral packet." };
  }
}
