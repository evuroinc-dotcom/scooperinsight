'use client';

import { useState, useEffect } from 'react';
import { Activity, AlertCircle, CheckCircle, Droplets, Share2, RefreshCw, Camera, Video, Leaf, Beef, Wind, Atom } from 'lucide-react';
import { getHealthInsights } from '@/app/actions';
import type { HealthInsightsOutput } from '@/ai/flows/generate-health-insights';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts';
import { ChartConfig } from '@/components/ui/chart';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import html2pdf from "html2pdf.js";

type StageInsightsProps = {
  resetDemo: () => void;
};

type InsightData = HealthInsightsOutput & {
  nickname: string;
  tagId: string;
  historicalData: { date: string; healthScore: number }[];
  hydrationStatus: string;
  petHeartRate: number;
  averageSignals: {
    carbohydrate: number;
    protein: number;
    oxygen: number;
    nitrogen: number;
  };
};

const chartConfig = {
  healthScore: {
    label: 'Health Score',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

const LoadingState = () => (
  <div className="text-center py-12 animate-fade-in max-w-lg mx-auto">
      <div className="w-16 h-16 mx-auto mb-6 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      <h2 className="text-3xl font-bold text-foreground mb-3 font-headline">Generating Health Report...</h2>
      <p className="text-lg text-muted-foreground">Our AI is analyzing Hydra's data to generate personalized insights. This will just take a moment.</p>
  </div>
);

const ErrorState = ({ resetDemo, error }: { resetDemo: () => void, error: string | null }) => (
  <div className="text-center py-12 animate-fade-in max-w-lg mx-auto">
    <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
    <h2 className="text-3xl font-bold text-destructive mb-3 font-headline">Analysis Failed</h2>
    <p className="text-lg text-muted-foreground mb-8">{error || 'An unexpected error occurred.'}</p>
    <Button onClick={resetDemo}><RefreshCw className="mr-2" />Start Over</Button>
  </div>
);

export default function StageInsights({ resetDemo }: StageInsightsProps) {
  const [insights, setInsights] = useState<InsightData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [scanDate, setScanDate] = useState('');

  const exportPDF = () => {
    const element = document.getElementById("report-root");
    const opt = {
      margin: 0.5,
      filename: 'EvuroPet_Health_Report.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    html2pdf().from(element).set(opt).save();
  };

  useEffect(() => {
    const fetchInsights = async () => {
      try {
        setLoading(true);
        const result = await getHealthInsights();
        setInsights(result as InsightData);
      } catch (e) {
        setError('Could not load health insights. Please try again.');
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    setScanDate(new Date().toLocaleString('en-US', { month: 'long', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true }));
    fetchInsights();
  }, []);

  if (loading) return <LoadingState />;
  if (error || !insights) return <ErrorState resetDemo={resetDemo} error={error} />;

  const isStatusNormal = insights.healthScore >= 80;
  const statusIcon = isStatusNormal ? <CheckCircle className="w-10 h-10" /> : <AlertCircle className="w-10 h-10" />;
  const statusBg = isStatusNormal ? 'from-success to-green-600' : 'from-destructive to-red-600';
  
  const getHydrationBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case 'amber':
        return <Badge variant="outline" className="border-yellow-400 text-yellow-800 bg-yellow-100">Concern</Badge>;
      case 'clear':
        return <Badge variant="outline" className="border-green-300 text-success-foreground bg-success">Normal</Badge>;
      case 'dark':
        return <Badge variant="outline" className="border-red-400 text-red-800 bg-red-100">High Concern</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  }

  return (
    <div id="report-root" className="max-w-4xl mx-auto animate-fade-in">
      <header className="text-center mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-1 font-headline">{insights.nickname} · ScooperLeash OMAXY</h1>
        <p className="text-sm text-muted-foreground">Tag ID: {insights.tagId}</p>
        <p className="text-sm text-muted-foreground mt-2">{scanDate}</p>
      </header>
      
      <div className={`bg-gradient-to-r ${statusBg} rounded-2xl shadow-lg p-6 mb-6 text-primary-foreground`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">{statusIcon}</div>
            <div>
              <h3 className="text-2xl font-bold">{insights.overallStatus}</h3>
              <p className="opacity-80">Top-line summary of this scan.</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-4xl font-bold">{insights.healthScore}</p>
            <p className="text-sm opacity-80">Health Score</p>
          </div>
        </div>
      </div>

      <div className="mb-6 space-y-6">
        <Card>
            <CardHeader>
                <CardTitle>Health Journal Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <p>{insights.narrativeSummary}</p>
              </div>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
            <CardTitle>Historical Health Score</CardTitle>
            </CardHeader>
            <CardContent>
            <ChartContainer config={chartConfig} className="h-64">
                <LineChart data={insights.historicalData}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis domain={[80, 100]} hide />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line dataKey="healthScore" type="monotone" stroke="var(--color-healthScore)" strokeWidth={2} dot={true} />
                </LineChart>
            </ChartContainer>
            </CardContent>
        </Card>
      </div>
      
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Detailed Signal Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Hydration */}
              <Card>
              <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                      <Droplets className="w-5 h-5 text-primary" />
                      <h4 className="font-semibold text-foreground">Hydration</h4>
                  </div>
                  {getHydrationBadge(insights.hydrationStatus)}
                  </div>
                  <p className="text-xs text-muted-foreground">{insights.hydrationAnalysis}</p>
              </CardContent>
              </Card>

              {/* Heart Rate */}
              <Card>
              <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                      <Activity className="w-5 h-5 text-destructive" />
                      <h4 className="font-semibold text-foreground">Pet Heart Rate</h4>
                      </div>
                      <Badge variant="outline">Active</Badge>
                  </div>
                  <p className="text-3xl font-bold text-foreground mb-1">{insights.petHeartRate} <span className="text-base font-normal text-muted-foreground">BPM</span></p>
                  <p className="text-xs text-muted-foreground mt-1">{insights.heartRateAnalysis}</p>
              </CardContent>
              </Card>

              {/* Protein */}
              <Card>
              <CardContent className="p-5">
                  <div className="flex items-center space-x-2 mb-3">
                  <Beef className="w-5 h-5 text-accent" />
                  <h4 className="font-semibold text-foreground">Protein</h4>
                  </div>
                  <p className="text-3xl font-bold text-foreground mb-1">{insights.averageSignals.protein} <span className="text-base font-normal text-muted-foreground">/ 100</span></p>
                  <p className="text-xs text-muted-foreground mt-1">{insights.proteinAnalysis}</p>
              </CardContent>
              </Card>

              {/* Carbohydrate */}
              <Card>
              <CardContent className="p-5">
                  <div className="flex items-center space-x-2 mb-3">
                  <Leaf className="w-5 h-5 text-green-500" />
                  <h4 className="font-semibold text-foreground">Carbohydrate</h4>
                  </div>
                  <p className="text-3xl font-bold text-foreground mb-1">{insights.averageSignals.carbohydrate} <span className="text-base font-normal text-muted-foreground">/ 100</span></p>
                  <p className="text-xs text-muted-foreground mt-1">{insights.carbohydrateAnalysis}</p>
              </CardContent>
              </Card>

              {/* Oxygen */}
              <Card>
              <CardContent className="p-5">
                  <div className="flex items-center space-x-2 mb-3">
                  <Wind className="w-5 h-5 text-sky-500" />
                  <h4 className="font-semibold text-foreground">Oxygen</h4>
                  </div>
                  <p className="text-3xl font-bold text-foreground mb-1">{insights.averageSignals.oxygen} <span className="text-base font-normal text-muted-foreground">/ 100</span></p>
                  <p className="text-xs text-muted-foreground mt-1">{insights.oxygenAnalysis}</p>
              </CardContent>
              </Card>

              {/* Nitrogen */}
              <Card>
              <CardContent className="p-5">
                  <div className="flex items-center space-x-2 mb-3">
                  <Atom className="w-5 h-5 text-purple-500" />
                  <h4 className="font-semibold text-foreground">Nitrogen</h4>
                  </div>
                  <p className="text-3xl font-bold text-foreground mb-1">{insights.averageSignals.nitrogen} <span className="text-base font-normal text-muted-foreground">/ 100</span></p>
                  <p className="text-xs text-muted-foreground mt-1">{insights.nitrogenAnalysis}</p>
              </CardContent>
              </Card>
          </div>
        </CardContent>
      </Card>


      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center"><Camera className="mr-2" />Photo Gallery</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
            {PlaceHolderImages.slice(0, 15).map((image) => (
              <div key={image.id} className="aspect-square relative rounded-lg overflow-hidden group">
                 <Image src={image.imageUrl} alt={image.description} layout="fill" objectFit="cover" className="group-hover:scale-110 transition-transform duration-300" data-ai-hint={image.imageHint} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center"><Video className="mr-2" />Video Gallery</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="aspect-video bg-secondary rounded-lg flex items-center justify-center relative group overflow-hidden">
                <Image src={`https://picsum.photos/seed/${i+100}/300/200`} alt={`video placeholder ${i}`} layout="fill" objectFit="cover" className="group-hover:scale-110 transition-transform duration-300" data-ai-hint="dog playing" />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors"></div>
                <div className="absolute w-12 h-12 bg-white/50 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                </div>
              </div>
            ))}
          </div>
           <p className="text-xs text-muted-foreground mt-2">Videos are limited to 2 minutes in length.</p>
        </CardContent>
      </Card>

      <footer className="text-center text-muted-foreground text-xs mt-8">
        <p>Data captured during active scoop events only. Processed locally before sync.</p>
      </footer>

      <div className="mt-8 flex justify-center space-x-4 print:hidden">
        <Button variant="outline" onClick={resetDemo}><RefreshCw className="mr-2" />Restart Demo</Button>
        <Button onClick={exportPDF}><Share2 className="mr-2" />Share with Vet</Button>
      </div>
    </div>
  );
}
