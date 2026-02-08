
import { NextResponse } from 'next/server';
import { generateHealthInsights, type HealthInsightsInput } from '@/ai/flows/generate-health-insights';
import type { Household } from '@/types/household';
import type { Walk } from '@/types/walk';

export async function POST(request: Request) {
  // In a real app, we might get a walkId from the request body
  // and fetch data from Firestore. For this demo, we use mock data.
  // const { walkId } = await request.json();

  const householdData: Household = {
    nickname: "Hydra",
    breed: "French Bulldog",
    tagId: "SL-HYDRA-0091",
  };

  const walkData: Walk = {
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
    nickname: householdData.nickname,
    breed: householdData.breed,
    timestamp: walkData.timestamp,
    hydrationStatus: walkData.hydrationStatus,
    petHeartRate: walkData.petHeartRate,
    signals: walkData.signals,
  };
  
  try {
    const insights = await generateHealthInsights(input);
    
    const historicalData = [
      { date: '3 mo. ago', healthScore: 88 },
      { date: '2 mo. ago', healthScore: 90 },
      { date: '1 mo. ago', healthScore: 92 },
      { date: 'This week', healthScore: insights.healthScore },
    ];

    const averageSignals = {
        carbohydrate: Math.round(walkData.signals.carbohydrate.reduce((a, b) => a + b, 0) / walkData.signals.carbohydrate.length),
        protein: Math.round(walkData.signals.protein.reduce((a, b) => a + b, 0) / walkData.signals.protein.length),
        oxygen: Math.round(walkData.signals.oxygen.reduce((a, b) => a + b, 0) / walkData.signals.oxygen.length),
        nitrogen: Math.round(walkData.signals.nitrogen.reduce((a, b) => a + b, 0) / walkData.signals.nitrogen.length),
    };

    const scanDate = new Date().toLocaleString('en-US', { month: 'long', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true });

    const fullReport = { ...insights, ...walkData, ...householdData, historicalData, averageSignals, scanDate };

    return NextResponse.json(fullReport);

  } catch (error) {
    console.error("Error generating health insights:", error);
    return NextResponse.json({ message: 'Failed to generate health insights.' }, { status: 500 });
  }
}
