'use client';

import { useState, useEffect } from 'react';
import { Activity, AlertCircle, CheckCircle, Droplets, Heart, Share2, RefreshCw, Camera, Video } from 'lucide-react';
import { getHealthInsights } from '@/app/actions';
import type { HealthInsightsOutput } from '@/ai/flows/generate-health-insights';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts';
import { ChartConfig } from '@/components/ui/chart';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

type StageInsightsProps = {
  resetDemo: () => void;
};

type InsightData = HealthInsightsOutput & {
  historicalData: { date: string; healthScore: number }[];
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
      <p className="text-lg text-muted-foreground">Our AI is analyzing Max's data to generate personalized insights. This will just take a moment.</p>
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

  const isStatusNormal = insights.overallStatus.toLowerCase().includes('normal');
  const statusIcon = isStatusNormal ? <CheckCircle className="w-10 h-10" /> : <AlertCircle className="w-10 h-10" />;
  const statusBg = isStatusNormal ? 'from-success to-green-600' : 'from-destructive to-red-600';

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <div className="text-center mb-8">
        <Badge variant="secondary" className="bg-success/10 text-success mb-4">Analysis Complete</Badge>
        <h2 className="text-3xl font-bold text-foreground mb-3 font-headline">Health Insights for Max</h2>
        <p className="text-lg text-muted-foreground">{scanDate}</p>
      </div>

      <div className={`bg-gradient-to-r ${statusBg} rounded-2xl shadow-lg p-6 mb-6 text-primary-foreground`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">{statusIcon}</div>
            <div>
              <h3 className="text-2xl font-bold">{insights.overallStatus}</h3>
              <p className="opacity-80">No immediate health concerns detected.</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-4xl font-bold">{insights.healthScore}</p>
            <p className="text-sm opacity-80">Health Score</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <Droplets className="w-5 h-5 text-primary" />
                <h4 className="font-semibold text-foreground">Moisture Level</h4>
              </div>
              <Badge variant="outline" className="border-green-300 text-success-foreground bg-success">{insights.moistureStatus.split(' ')[0]}</Badge>
            </div>
            <div className="flex items-end space-x-2 mb-2">
              <p className="text-3xl font-bold text-foreground">72%</p>
              <p className="text-sm text-muted-foreground mb-1">Target: 65-75%</p>
            </div>
            <Progress value={72} className="h-2 [&>div]:bg-primary" />
            <p className="text-xs text-muted-foreground mt-2">{insights.moistureStatus}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <Heart className="w-5 h-5 text-accent" />
                <h4 className="font-semibold text-foreground">Protein Level</h4>
              </div>
              <Badge variant="outline" className="border-green-300 text-success-foreground bg-success">{insights.proteinStatus.split(' ')[0]}</Badge>
            </div>
            <div className="flex items-end space-x-2 mb-2">
              <p className="text-3xl font-bold text-foreground">25%</p>
              <p className="text-sm text-muted-foreground mb-1">Target: 20-30%</p>
            </div>
            <Progress value={25} className="h-2 [&>div]:bg-accent" />
            <p className="text-xs text-muted-foreground mt-2">{insights.proteinStatus}</p>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-6">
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

      <Card>
        <CardContent className="p-5">
          <h4 className="font-semibold text-foreground mb-2">Additional Insights</h4>
          <p className="text-sm text-muted-foreground">{insights.additionalInsights}</p>
        </CardContent>
      </Card>

      <div className="mt-8 flex justify-center space-x-4">
        <Button variant="outline" onClick={resetDemo}><RefreshCw className="mr-2" />Restart Demo</Button>
        <Button><Share2 className="mr-2" />Share with Vet</Button>
      </div>
    </div>
  );
}
