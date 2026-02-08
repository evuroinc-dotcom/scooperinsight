
'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import { Activity, AlertCircle, Share2, RefreshCw, Droplets, Beef, Wind, Bot, ShieldCheck, ShieldAlert, BarChart2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { exportPDF } from '@/lib/pdf';
import type { DashboardData, Tile } from '@/types/report';
import { format } from 'date-fns';

import BioSignalChart from '@/components/charts/BioSignalChart';
import Header from '@/components/app/header';
import Footer from '@/components/app/footer';
import { Badge } from '@/components/ui/badge';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"


const LoadingState = () => (
  <div className="text-center py-12 animate-fade-in max-w-lg mx-auto">
    <div className="w-16 h-16 mx-auto mb-6 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
    <h2 className="text-3xl font-bold text-foreground mb-3 font-headline">Loading ScooperInsight Dashboard...</h2>
    <p className="text-lg text-muted-foreground">Fetching the latest data for Hydra. This will just take a moment.</p>
  </div>
);

const ErrorState = ({ error }: { error: string | null }) => (
  <div className="text-center py-12 animate-fade-in max-w-lg mx-auto">
    <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
    <h2 className="text-3xl font-bold text-destructive mb-3 font-headline">Dashboard Load Failed</h2>
    <p className="text-lg text-muted-foreground mb-8">{error || 'An unexpected error occurred.'}</p>
    <Button asChild><Link href="/"><RefreshCw className="mr-2" />Start Over</Link></Button>
  </div>
);

const DashboardTile = ({ icon, title, tileData }: { icon: React.ReactNode, title: string, tileData: Tile }) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between pb-2">
      <CardTitle className="text-sm font-medium flex items-center">{icon}<span className="ml-2">{title}</span></CardTitle>
      <Badge variant={tileData.status === 'BALANCED' ? 'default' : 'destructive'} className={tileData.status === 'BALANCED' ? 'bg-success' : ''}>{tileData.status}</Badge>
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{tileData.score}</div>
      <p className="text-xs text-muted-foreground">Health Score</p>
    </CardContent>
  </Card>
);

const GatedContent = ({ children, title, requiredPlan }: { children: React.ReactNode, title: string, requiredPlan: string }) => (
  <Card className="relative text-center flex items-center justify-center min-h-[200px]">
    <div className="absolute inset-0 bg-background/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center p-4">
        <ShieldAlert className="w-10 h-10 text-primary mb-4" />
        <h3 className="text-lg font-semibold mb-2">{title} Requires Upgrade</h3>
        <p className="text-muted-foreground text-sm mb-4">
          This feature is available on the <span className="font-semibold text-primary">{requiredPlan}</span> plan.
        </p>
        <Button>Upgrade Now</Button>
    </div>
    <div className="blur-sm scale-105">{children}</div>
  </Card>
);

function ReportPageContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const walkId = params.walkId as string;
  const plan = searchParams.get('plan') || 'free';

  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!walkId) return;
    const fetchReport = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(`/api/generateReport?plan=${plan}`, {
          method: 'POST', // Using POST as per original structure, though GET is more appropriate for fetching
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ walkId }), // Body might not be needed if API switches to GET
        });
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || 'Failed to fetch dashboard');
        }
        const data = await response.json();
        setDashboardData(data);
      } catch (e: any) {
        setError(e.message || 'Could not load dashboard data.');
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
  }, [walkId, plan]);
  
  if (loading) {
    return (
      <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 text-foreground font-body">
        <Header />
        <main className="flex-grow flex items-center justify-center w-full">
          <LoadingState />
        </main>
        <Footer />
      </div>
    );
  }
  
  if (error || !dashboardData) {
    return (
       <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 text-foreground font-body">
        <Header />
        <main className="flex-grow flex items-center justify-center w-full">
          <ErrorState error={error} />
        </main>
        <Footer />
      </div>
    );
  }

  const { pet, device, tiles, graphs, insights, scanDate } = dashboardData;
  const { features } = device;

  const getPlanBadge = (plan: string) => {
    switch(plan) {
      case 'INSIGHT_PRO':
        return <Badge className="bg-primary hover:bg-primary/90">Insight Pro</Badge>;
      case 'INSIGHTPLUS':
        return <Badge variant="secondary">Insight Plus</Badge>;
      default:
        return <Badge variant="outline">Free Preview</Badge>;
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 text-foreground font-body">
      <Header />
      <main className="flex-grow max-w-5xl mx-auto px-6 py-8 w-full">
        <div id="report-root" className="animate-fade-in space-y-8">
          <header className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-1 font-headline">{pet.name}'s Dashboard</h1>
              <p className="text-sm text-muted-foreground">Last updated: {scanDate}</p>
            </div>
            <div className="text-right">
              <div className="font-semibold">{pet.breed}, {pet.ageYears} years old</div>
              <div className="text-xs text-muted-foreground">Device: {device.deviceId}</div>
              {getPlanBadge(device.plan)}
            </div>
          </header>
          
          {/* Tiles Section */}
          <Card>
            <CardHeader>
                <CardTitle>Key Health Indicators</CardTitle>
                <CardDescription>At-a-glance summary from the latest scan.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  {tiles && features.hydrationTile && <DashboardTile icon={<Droplets />} title="Hydration" tileData={tiles.hydration} />}
                  {tiles && features.nutritionTile && <DashboardTile icon={<Beef />} title="Nutrition" tileData={tiles.nutrition} />}
                  {tiles && features.fatigueTile && <DashboardTile icon={<Activity />} title="Fatigue" tileData={tiles.fatigue} />}
                </div>
            </CardContent>
          </Card>

          {/* Graphs Section */}
          <div>
            {features.graphs && graphs ? (
              <Card>
                <CardHeader>
                    <CardTitle>Historical Trends</CardTitle>
                    <CardDescription>Visualize hydration, nutrition, and fatigue over the last 30 days.</CardDescription>
                </CardHeader>
                <CardContent>
                    <BioSignalChart data={graphs.hydration} metric="Hydration" />
                    <BioSignalChart data={graphs.nutrition} metric="Nutrition" />
                    <BioSignalChart data={graphs.fatigue} metric="Fatigue" />
                </CardContent>
              </Card>
            ) : (
              <GatedContent title="Historical Graphs" requiredPlan="Insight Pro">
                <BarChart2 className="w-24 h-24 text-muted-foreground/20" />
              </GatedContent>
            )}
          </div>
          
          {/* AI Insights Section */}
           <div>
              {features.aiInsights && insights.length > 0 ? (
                <Card>
                  <CardHeader>
                      <CardTitle>AI Generated Insights</CardTitle>
                      <CardDescription>Our AI has identified the following patterns in {pet.name}'s data.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                      {insights.map(insight => (
                          <Card key={insight.id} className="bg-secondary/50">
                              <CardContent className="p-4 flex items-start space-x-4">
                                  <div className="bg-primary/10 p-2 rounded-full"><Bot className="w-5 h-5 text-primary"/></div>
                                  <div>
                                      <p className="font-semibold text-sm">{insight.message}</p>
                                      <p className="text-xs text-muted-foreground">{format(new Date(insight.createdAt), 'MMMM d, yyyy, h:mm a')}</p>
                                  </div>
                              </CardContent>
                          </Card>
                      ))}
                  </CardContent>
                </Card>
              ) : (
                <GatedContent title="AI Insights" requiredPlan="Insight Pro">
                   <Bot className="w-24 h-24 text-muted-foreground/20" />
                </GatedContent>
              )}
           </div>

          <footer className="text-center text-muted-foreground text-xs mt-8">
            <p>Data captured during active scoop events only. Processed locally before sync.</p>
          </footer>

          <div className="mt-8 flex justify-center space-x-4 print:hidden">
            <Button variant="outline" asChild><Link href="/"><RefreshCw className="mr-2" />Back to Home</Link></Button>
            {features.pdfReport ? (
                <Button onClick={exportPDF}><Share2 className="mr-2" />Share with Vet</Button>
            ) : (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="inline-block">
                      <Button disabled><Share2 className="mr-2" />Share with Vet</Button>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Upgrade to Insight Pro to export PDF reports.</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default function ReportPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ReportPageContent />
    </Suspense>
  );
}
