
import { NextRequest, NextResponse } from 'next/server';
import type { DashboardData } from '@/types/report';

// Helper function to generate mock historical data
const generateGraphData = (points: number, base: number, variance: number) => {
  return Array.from({ length: points }, (_, i) => ({
    t: new Date(Date.now() - (points - i) * 24 * 60 * 60 * 1000).toISOString(),
    v: Math.floor(base + (Math.random() - 0.5) * variance),
  }));
};

// Helper function to classify scores
const classifyScore = (score: number | null) => {
  if (score === null) return "UNKNOWN";
  if (score < 30) return "LOW";
  if (score > 70) return "HIGH";
  return "BALANCED";
};

const classifyFatigue = (score: number | null) => {
  if (score === null) return "UNKNOWN";
  if (score > 70) return "HIGH_FATIGUE";
  if (score < 30) return "RESTED";
  return "NORMAL";
};


const generateMockDashboardData = (plan: 'FREE_PREVIEW' | 'INSIGHT_PRO'): DashboardData => {
  const isPro = plan === 'INSIGHT_PRO';

  const latestTelemetry = {
    hydration: 62,
    nutrition: 55,
    fatigue: 28,
  };

  const dashboard: DashboardData = {
    pet: {
      id: "pet_123",
      name: "Hydra",
      breed: "French Bulldog",
      ageYears: 3,
    },
    device: {
      deviceId: "SL-TEST-001",
      plan: plan,
      features: {
        hydrationTile: true,
        nutritionTile: true,
        fatigueTile: true,
        graphs: isPro,
        aiInsights: isPro,
        pdfReport: isPro,
      },
    },
    tiles: {
      hydration: {
        score: latestTelemetry.hydration,
        status: classifyScore(latestTelemetry.hydration),
      },
      nutrition: {
        score: latestTelemetry.nutrition,
        status: classifyScore(latestTelemetry.nutrition),
      },
      fatigue: {
        score: latestTelemetry.fatigue,
        status: classifyFatigue(latestTelemetry.fatigue),
      },
    },
    graphs: isPro
      ? {
          hydration: generateGraphData(30, 60, 10),
          nutrition: generateGraphData(30, 55, 15),
          fatigue: generateGraphData(30, 30, 20),
        }
      : null,
    insights: isPro
      ? [
          {
            id: 'ins_1',
            type: 'HYDRATION_DROP',
            message: 'Hydration dipped 12% vs last week average. Ensure fresh water is available.',
            createdAt: new Date().toISOString(),
          },
          {
            id: 'ins_2',
            type: 'NUTRITION_SPIKE',
            message: 'A significant spike in protein was detected. Any recent changes to diet?',
            createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          },
        ]
      : [],
    scanDate: new Date().toLocaleString('en-US', { month: 'long', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true }),
  };

  return dashboard;
};


export async function POST(request: NextRequest) {
  // We use POST to simulate a secure request, but will get plan from query param for demo
  const url = new URL(request.url);
  const planParam = url.searchParams.get('plan');
  
  const plan = planParam === 'pro' ? 'INSIGHT_PRO' : 'FREE_PREVIEW';

  try {
    const dashboardData = generateMockDashboardData(plan);
    return NextResponse.json(dashboardData);
  } catch (error) {
    console.error("Error generating dashboard data:", error);
    return NextResponse.json({ message: 'Failed to generate dashboard data.' }, { status: 500 });
  }
}
