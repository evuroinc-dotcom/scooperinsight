
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/app/header';
import StageIntro from '@/components/app/stage-intro';
import StageScoop from '@/components/app/stage-scoop';
import StageScan from '@/components/app/stage-scan';
import StageUpload from '@/components/app/stage-upload';
import StageAnalysis from '@/components/app/stage-analysis';
import Footer from '@/components/app/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const STAGES = {
  INTRO: 'intro',
  SCOOP: 'scoop',
  SCAN: 'scan',
  UPLOAD: 'upload',
  ANALYSIS: 'analysis',
};

const STAGE_DURATIONS: { [key: string]: number } = {
  [STAGES.SCOOP]: 3000,
  [STAGES.SCAN]: 4000,
  [STAGES.UPLOAD]: 4000,
  [STAGES.ANALYSIS]: 3500,
};

export default function EvuroPetDemoPage() {
  const [stage, setStage] = useState(STAGES.INTRO);
  const router = useRouter();

  const nextStage = () => {
    const currentStageIndex = Object.values(STAGES).indexOf(stage);
    if (currentStageIndex < Object.values(STAGES).length - 1) {
      setStage(Object.values(STAGES)[currentStageIndex + 1]);
    } else {
      // After last stage, navigate to dashboard with Pro plan
      router.push('/report/demo-walk?plan=pro');
    }
  };

  const resetDemo = () => {
    setStage(STAGES.INTRO);
  };

  useEffect(() => {
    if (stage !== STAGES.INTRO) {
      const timer = setTimeout(() => {
        nextStage();
      }, STAGE_DURATIONS[stage]);
      return () => clearTimeout(timer);
    }
  }, [stage]);


  const renderStage = () => {
    switch (stage) {
      case STAGES.INTRO:
        return <StageIntro nextStage={nextStage} />;
      case STAGES.SCOOP:
        return <StageScoop nextStage={nextStage} />;
      case STAGES.SCAN:
        return <StageScan />;
      case STAGES.UPLOAD:
        return <StageUpload />;
      case STAGES.ANALYSIS:
        return <StageAnalysis />;
      default:
        return <StageIntro nextStage={nextStage} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 text-foreground font-body">
      <Header />
      <main className="flex-grow max-w-6xl mx-auto px-6 py-8 w-full">
        {stage === STAGES.INTRO ? (
           <>
            <StageIntro nextStage={nextStage} />
            <div className="max-w-4xl mx-auto mt-16">
              <Card>
                <CardHeader>
                  <CardTitle className="text-center text-2xl font-bold text-foreground">
                    View Dashboard by Plan
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild>
                    <Link href="/report/demo-walk?plan=free">
                      Free Plan Dashboard <ArrowRight className="ml-2" />
                    </Link>
                  </Button>
                   <Button asChild variant="outline">
                    <Link href="/report/demo-walk?plan=pro">
                      Insight Pro Dashboard <ArrowRight className="ml-2" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </>
        ) : (
           renderStage()
        )}
      </main>
      <Footer />
    </div>
  );
}
