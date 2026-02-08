
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Activity, AlertCircle, CheckCircle, Droplets, Share2, RefreshCw, Atom, Beef, Leaf, Wind } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { exportPDF } from '@/lib/pdf';
import type { FullReportData } from '@/types/report';

import NarrativeCard from '@/components/report/NarrativeCard';
import BioSignalChart from '@/components/charts/BioSignalChart';
import MetricCard from '@/components/report/MetricCard';
import HydraIndicator from '@/components/charts/HydraIndicator';
import Header from '@/components/app/header';
import Footer from '@/components/app/footer';

const LoadingState = () => (
  <div className="text-center py-12 animate-fade-in max-w-lg mx-auto">
      <div className="w-16 h-16 mx-auto mb-6 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      <h2 className="text-3xl font-bold text-foreground mb-3 font-headline">Generating Health Report...</h2>
      <p className="text-lg text-muted-foreground">Our AI is analyzing Hydra's data to generate personalized insights. This will just take a moment.</p>
  </div>
);

const ErrorState = ({ error }: { error: string | null }) => (
  <div className="text-center py-12 animate-fade-in max-w-lg mx-auto">
    <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
    <h2 className="text-3xl font-bold text-destructive mb-3 font-headline">Analysis Failed</h2>
    <p className="text-lg text-muted-foreground mb-8">{error || 'An unexpected error occurred.'}</p>
    <Button asChild><Link href="/"><RefreshCw className="mr-2" />Start Over</Link></Button>
  </div>
);

export default function ReportPage() {
  const params = useParams();
  const walkId = params.walkId as string;

  const [reportData, setReportData] = useState<FullReportData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!walkId) return;
    const fetchReport = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch('/api/generateReport', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ walkId }),
        });
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || 'Failed to fetch report');
        }
        const data = await response.json();
        setReportData(data);
      } catch (e: any) {
        setError(e.message || 'Could not load health report.');
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
  }, [walkId]);
  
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
  
  if (error || !reportData) {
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

  const {
    nickname,
    tagId,
    scanDate,
    overallStatus,
    healthScore,
    narrativeSummary,
    historicalData,
    hydrationStatus,
    hydrationAnalysis,
    petHeartRate,
    heartRateAnalysis,
    averageSignals,
    proteinAnalysis,
    carbohydrateAnalysis,
    oxygenAnalysis,
    nitrogenAnalysis
  } = reportData;

  const isStatusNormal = healthScore >= 80;
  const statusIcon = isStatusNormal ? <CheckCircle className="w-10 h-10" /> : <AlertCircle className="w-10 h-10" />;
  const statusBg = isStatusNormal ? 'from-success to-green-600' : 'from-destructive to-red-600';

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 text-foreground font-body">
      <Header />
        <main className="flex-grow max-w-4xl mx-auto px-6 py-8 w-full">
        <div id="report-root" className="animate-fade-in">
          <header className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-1 font-headline">{nickname} · ScooperLeash OMAXY</h1>
            <p className="text-sm text-muted-foreground">Tag ID: {tagId}</p>
            <p className="text-sm text-muted-foreground mt-2">{scanDate}</p>
          </header>
          
          <div className={`bg-gradient-to-r ${statusBg} rounded-2xl shadow-lg p-6 mb-6 text-primary-foreground`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">{statusIcon}</div>
                <div>
                  <h3 className="text-2xl font-bold">{overallStatus}</h3>
                  <p className="opacity-80">Top-line summary of this scan.</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-4xl font-bold">{healthScore}</p>
                <p className="text-sm opacity-80">Health Score</p>
              </div>
            </div>
          </div>

          <div className="mb-6 space-y-6">
            <NarrativeCard narrative={narrativeSummary} />
            <BioSignalChart data={historicalData} />
          </div>
          
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Detailed Signal Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                            <Droplets className="w-5 h-5 text-primary" />
                            <h4 className="font-semibold text-foreground">Hydration</h4>
                        </div>
                        <HydraIndicator status={hydrationStatus} />
                      </div>
                      <p className="text-xs text-muted-foreground">{hydrationAnalysis}</p>
                    </CardContent>
                  </Card>
                  
                  <MetricCard
                    icon={<Activity className="w-5 h-5 text-destructive" />}
                    title="Pet Heart Rate"
                    value={petHeartRate}
                    unit="BPM"
                    analysis={heartRateAnalysis}
                  />

                  <MetricCard
                    icon={<Beef className="w-5 h-5 text-accent" />}
                    title="Protein"
                    value={averageSignals.protein}
                    unit="/ 100"
                    analysis={proteinAnalysis}
                  />

                  <MetricCard
                    icon={<Leaf className="w-5 h-5 text-green-500" />}
                    title="Carbohydrate"
                    value={averageSignals.carbohydrate}
                    unit="/ 100"
                    analysis={carbohydrateAnalysis}
                  />

                  <MetricCard
                    icon={<Wind className="w-5 h-5 text-sky-500" />}
                    title="Oxygen"
                    value={averageSignals.oxygen}
                    unit="/ 100"
                    analysis={oxygenAnalysis}
                  />

                  <MetricCard
                    icon={<Atom className="w-5 h-5 text-purple-500" />}
                    title="Nitrogen"
                    value={averageSignals.nitrogen}
                    unit="/ 100"
                    analysis={nitrogenAnalysis}
                  />
              </div>
            </CardContent>
          </Card>

          <footer className="text-center text-muted-foreground text-xs mt-8">
            <p>Data captured during active scoop events only. Processed locally before sync.</p>
          </footer>

          <div className="mt-8 flex justify-center space-x-4 print:hidden">
            <Button variant="outline" asChild><Link href="/"><RefreshCw className="mr-2" />Start Over</Link></Button>
            <Button onClick={exportPDF}><Share2 className="mr-2" />Share with Vet</Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
