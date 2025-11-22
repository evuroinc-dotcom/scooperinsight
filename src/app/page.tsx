
'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/app/header';
import StageIntro from '@/components/app/stage-intro';
import StageScoop from '@/components/app/stage-scoop';
import StageScan from '@/components/app/stage-scan';
import StageUpload from '@/components/app/stage-upload';
import StageAnalysis from '@/components/app/stage-analysis';
import StageInsights from '@/components/app/stage-insights';
import Link from 'next/link';

const STAGES = {
  INTRO: 'intro',
  SCOOP: 'scoop',
  SCAN: 'scan',
  UPLOAD: 'upload',
  ANALYSIS: 'analysis',
  INSIGHTS: 'insights',
};

const STAGE_DURATIONS: { [key: string]: number } = {
  [STAGES.SCOOP]: 3000,
  [STAGES.SCAN]: 4000,
  [STAGES.UPLOAD]: 4000,
  [STAGES.ANALYSIS]: 3500,
};

export default function ScooperleashDemoPage() {
  const [stage, setStage] = useState(STAGES.INTRO);

  const nextStage = () => {
    switch (stage) {
      case STAGES.INTRO:
        setStage(STAGES.SCOOP);
        break;
      case STAGES.SCOOP:
        setStage(STAGES.SCAN);
        break;
      case STAGES.SCAN:
        setStage(STAGES.UPLOAD);
        break;
      case STAGES.UPLOAD:
        setStage(STAGES.ANALYSIS);
        break;
      case STAGES.ANALYSIS:
        setStage(STAGES.INSIGHTS);
        break;
      default:
        break;
    }
  };

  const resetDemo = () => {
    setStage(STAGES.INTRO);
  };

  useEffect(() => {
    if (stage !== STAGES.INTRO && stage !== STAGES.INSIGHTS) {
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
      case STAGES.INSIGHTS:
        return <StageInsights resetDemo={resetDemo} />;
      default:
        return <StageIntro nextStage={nextStage} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 text-foreground font-body">
      <Header />
      <main className="flex-grow max-w-6xl mx-auto px-6 py-8 w-full">
        {renderStage()}
      </main>
      <footer className="text-center text-muted-foreground text-sm p-4 border-t">
        <div className="flex justify-center items-center space-x-4">
          <span>© 2025 EVURO</span>
          <span className="text-gray-400">|</span>
          <Link href="/owner" className="hover:text-primary transition-colors">Owner Portal</Link>
          <span className="text-gray-400">|</span>
          <Link href="/walker" className="hover:text-primary transition-colors">Walker View</Link>
          <span className="text-gray-400">|</span>
          <Link href="/terms" className="hover:text-primary transition-colors">Terms of Use</Link>
          <span className="text-gray-400">|</span>
          <Link href="/privacy" className="hover:text-primary transition-colors">Privacy & Data Security</Link>
        </div>
      </footer>
    </div>
  );
}

    