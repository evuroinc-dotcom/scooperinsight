'use server';

import { generateHealthInsights, type HealthInsightsInput } from '@/ai/flows/generate-health-insights';
import { getBreedHealthInfo } from '@/ai/flows/get-breed-health-info';


export async function getHealthInsights() {
  // Mock data based on the data architect's model.
  const householdData = {
    nickname: "Hydra",
    breed: "French Bulldog",
    tagId: "SL-HYDRA-0091",
  };

  const walkData = {
    timestamp: new Date().toISOString(),
    hydrationStatus: "amber",
    petHeartRate: 138,
    signals: {
      carbohydrate: [42, 48, 51, 47],
      protein: [60, 58, 59, 61],
      oxygen: [72, 70, 68, 71],
      nitrogen: [55, 56, 54, 53]
    }
  };

  const input: HealthInsightsInput = {
    petNickname: householdData.nickname,
    breed: householdData.breed,
    walkTimestamp: walkData.timestamp,
    hydrationStatus: walkData.hydrationStatus,
    petHeartRate: walkData.petHeartRate,
    signals: walkData.signals,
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

    // Pass along the raw signal data for UI display
    const averageSignals = {
        carbohydrate: Math.round(walkData.signals.carbohydrate.reduce((a, b) => a + b, 0) / walkData.signals.carbohydrate.length),
        protein: Math.round(walkData.signals.protein.reduce((a, b) => a + b, 0) / walkData.signals.protein.length),
        oxygen: Math.round(walkData.signals.oxygen.reduce((a, b) => a + b, 0) / walkData.signals.oxygen.length),
        nitrogen: Math.round(walkData.signals.nitrogen.reduce((a, b) => a + b, 0) / walkData.signals.nitrogen.length),
    };

    return { ...insights, ...walkData, ...householdData, historicalData, averageSignals };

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
