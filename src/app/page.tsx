'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/app/header';
import StageIntro from '@/components/app/stage-intro';
import StageScoop from '@/components/app/stage-scoop';
import StageScan from '@/components/app/stage-scan';
import StageUpload from '@/components/app/stage-upload';
import StageAnalysis from '@/components/app/stage-analysis';
import StageInsights from '@/components/app/stage-insights';

export default function ScooperleashDemoPage() {
  const [stage, setStage] = useState(0);

  const stages = ['intro', 'scoop', 'scan', 'upload', 'analysis', 'insights'];

  const nextStage = () => {
    if (stage < stages.length - 1) {
      setStage((prevStage) => prevStage + 1);
    } else {
      setStage(0);
    }
  };

  const resetDemo = () => {
    setStage(0);
  }

  // Auto-advance for simulation stages
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (stage === 2) { // Scan stage
      timer = setTimeout(() => nextStage(), 3000);
    }
    if (stage === 3) { // Upload stage
      timer = setTimeout(() => nextStage(), 2500);
    }
    if (stage === 4) { // Analysis stage
      timer = setTimeout(() => nextStage(), 3000);
    }
    return () => clearTimeout(timer);
  }, [stage]);

  const renderStage = () => {
    switch (stage) {
      case 0:
        return <StageIntro nextStage={nextStage} />;
      case 1:
        return <StageScoop nextStage={nextStage} />;
      case 2:
        return <StageScan />;
      case 3:
        return <StageUpload />;
      case 4:
        return <StageAnalysis />;
      case 5:
        return <StageInsights resetDemo={resetDemo} />;
      default:
        return <StageIntro nextStage={nextStage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 text-foreground font-body">
      <Header />
      <main className="max-w-6xl mx-auto px-6 py-8">
        {renderStage()}
      </main>
    </div>
  );
}
