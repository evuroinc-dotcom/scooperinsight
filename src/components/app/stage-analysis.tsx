'use client';

import { useState, useEffect } from 'react';
import { CheckCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

interface AnalysisStepProps {
  label: string;
  isComplete: boolean;
  isProcessing: boolean;
}

const AnalysisStep = ({ label, isComplete, isProcessing }: AnalysisStepProps) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isProcessing) {
      const timer = setInterval(() => {
        setProgress(p => (p < 100 ? p + 20 : 100));
      }, 300);
      return () => clearInterval(timer);
    } else if(isComplete) {
      setProgress(100);
    }
  }, [isProcessing, isComplete]);

  return (
    <div className="flex items-center space-x-4">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${isComplete ? 'bg-success/10' : 'bg-secondary'}`}>
        {isComplete ? <CheckCircle className="w-6 h-6 text-success" /> : <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>}
      </div>
      <div className="flex-1">
        <p className="font-medium text-foreground">{label}</p>
        <Progress value={progress} className="h-1.5 mt-1" />
      </div>
    </div>
  );
};

type StageAnalysisProps = {
  nextStage: () => void;
};

export default function StageAnalysis({ nextStage }: StageAnalysisProps) {
  const [completedSteps, setCompletedSteps] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setCompletedSteps(1), 500),
      setTimeout(() => setCompletedSteps(2), 1500),
      setTimeout(() => setCompletedSteps(3), 2500),
      setTimeout(() => nextStage(), 4000) // Call nextStage after animations
    ];
    return () => timers.forEach(clearTimeout);
  }, [nextStage]);

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      <div className="text-center mb-8">
        <Badge variant="secondary" className="bg-primary/10 text-primary mb-4">Step 4 of 4</Badge>
        <h2 className="text-3xl font-bold text-foreground mb-3 font-headline">AI Analysis in Progress</h2>
        <p className="text-lg text-muted-foreground">
          Machine learning algorithms process your pet's health data.
        </p>
      </div>
      
      <Card className="shadow-lg border-primary/50">
        <CardContent className="p-8">
          <div className="space-y-6">
            <AnalysisStep label="Processing spectral data" isComplete={completedSteps >= 1} isProcessing={completedSteps === 0} />
            <AnalysisStep label="Analyzing composition markers" isComplete={completedSteps >= 2} isProcessing={completedSteps === 1} />
            <AnalysisStep label="Comparing historical trends" isComplete={completedSteps >= 3} isProcessing={completedSteps === 2} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
