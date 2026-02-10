'use client';

import { Zap } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useEffect } from 'react';

type StageScanProps = {
  nextStage: () => void;
};

export default function StageScan({ nextStage }: StageScanProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
        nextStage();
    }, 4000); // Let animation run for 4s
    return () => clearTimeout(timer);
  }, [nextStage]);

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      <div className="text-center mb-8">
        <Badge variant="secondary" className="bg-success/10 text-success mb-4">Step 2 of 4</Badge>
        <h2 className="text-3xl font-bold text-foreground mb-3 font-headline">Press Button to Scan</h2>
        <p className="text-lg text-muted-foreground">
          NIR laser beams analyze composition through the bag in 5 seconds.
        </p>
      </div>
      
      <Card className="shadow-lg border-success/50">
        <CardContent className="p-8">
          <div className="relative">
            <div className="w-64 h-64 mx-auto bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-3xl flex items-center justify-center relative overflow-hidden">
              <>
                <div className="absolute inset-0 bg-success/20 animate-pulse"></div>
                <div className="absolute top-0 left-0 right-0 h-1 bg-success animate-scan"></div>
                <div className="absolute top-0 left-0 right-0 h-1 bg-primary animate-scan [animation-delay:0.3s]"></div>
                <div className="absolute top-0 left-0 right-0 h-1 bg-accent animate-scan [animation-delay:0.6s]"></div>
              </>
              <div className="relative z-10">
                <div className="w-32 h-32 border-4 border-success rounded-full flex items-center justify-center bg-card/50">
                  <Zap className="w-16 h-16 text-success animate-pulse" />
                </div>
              </div>
            </div>
            <div className="mt-6 text-center">
              <div className="space-y-2">
                <p className="text-lg font-semibold text-success animate-pulse">Scanning in progress...</p>
                <div className="flex justify-center space-x-2">
                  <div className="w-2 h-2 bg-success rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-success rounded-full animate-bounce [animation-delay:0.1s]"></div>
                  <div className="w-2 h-2 bg-success rounded-full animate-bounce [animation-delay:0.2s]"></div>
                </div>
                <p className="text-sm text-muted-foreground">Analyzing moisture, protein, and composition...</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
