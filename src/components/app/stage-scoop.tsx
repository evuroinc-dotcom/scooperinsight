'use client';

import { Activity, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

type StageScoopProps = {
  nextStage: () => void;
};

const PoopIcon = () => (
  <svg className="w-32 h-32 text-muted-foreground" viewBox="0 0 100 100" fill="currentColor">
    <path d="M50 10 C 25 10, 25 35, 50 35 S 75 10, 50 10 Z" transform="translate(0, 50)"/>
    <path d="M50 10 C 30 10, 30 30, 50 30 S 70 10, 50 10 Z" transform="translate(0, 30) rotate(15 50 20)"/>
    <path d="M50 10 C 40 10, 40 20, 50 20 S 60 10, 50 10 Z" transform="translate(0, 15) rotate(-15 50 15)" />
  </svg>
);


export default function StageScoop({ nextStage }: StageScoopProps) {
  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      <div className="text-center mb-8">
        <Badge variant="secondary" className="bg-primary/10 text-primary mb-4">Step 1 of 4</Badge>
        <h2 className="text-3xl font-bold text-foreground mb-3 font-headline">Scoop As Usual</h2>
        <p className="text-lg text-muted-foreground">
          Use your ScooperInsight ® device like any normal pooper scooper with a biodegradable bag.
        </p>
      </div>
      
      <Card className="shadow-lg">
        <CardContent className="p-8">
          <div className="relative">
            <div className="w-64 h-64 mx-auto bg-gray-100 dark:bg-zinc-800 rounded-3xl flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-zinc-700 dark:to-zinc-800 opacity-50"></div>
              <div className="relative z-10">
                <PoopIcon />
              </div>
              <div className="absolute bottom-4 right-4 w-16 h-16 bg-primary rounded-full flex items-center justify-center shadow-lg">
                <Activity className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>
            <p className="text-center mt-6 text-muted-foreground italic">ScooperInsight ® device with specimen collected</p>
          </div>
        </CardContent>
      </Card>

      <div className="mt-8 text-center">
        <Button
          onClick={nextStage}
          size="lg"
          className="bg-primary hover:bg-primary/90"
        >
          Next: Scan Sample
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
