'use server';

import { generateHealthInsights, type HealthInsightsInput } from '@/ai/flows/generate-health-insights';
import { getBreedHealthInfo } from '@/ai/flows/get-breed-health-info';


export async function getHealthInsights() {
  // Using fixed data for the demo as requested.
  const input: HealthInsightsInput = {
    petName: 'Max',
    scanDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
    moistureLevel: 72,
    proteinLevel: 25, // Assuming a value for demonstration
    compositionMarkers: 'Normal. No unusual particulates detected.',
    historicalTrends: 'Moisture and protein levels are consistent with previous scans over the last 3 months.',
  };
  
  try {
    const insights = await generateHealthInsights(input);
    
    // Add mock historical data for the chart
    const historicalData = [
      { date: '3 mo. ago', healthScore: 88 },
      { date: '2 mo. ago', healthScore: 90 },
      { date: '1 mo. ago', healthScore: 92 },
      { date: 'This week', healthScore: insights.healthScore },
    ];

    return { ...insights, historicalData };

  } catch (error) {
    console.error("Error generating health insights:", error);
    // Return a mock error response or throw to be caught by the client
    throw new Error('Failed to generate health insights.');
  }
}


export async function askAiAboutBreed(breed: string) {
  try {
    const result = await getBreedHealthInfo({ breedName: breed });
    return result.healthProfile;
  } catch (error) {
    console.error("Error getting breed health info:", error);
    throw new Error('Failed to get breed health information.');
  }
}
