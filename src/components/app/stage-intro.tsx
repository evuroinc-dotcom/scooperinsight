'use client';

import { Heart, Zap, Cloud, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type StageIntroProps = {
  nextStage: () => void;
};

export default function StageIntro({ nextStage }: StageIntroProps) {
  const breeds = [
    'Labrador Retriever', 'French Bulldog', 'Golden Retriever', 'German Shepherd', 
    'Poodle', 'Bulldog', 'Beagle', 'Rottweiler', 'Dachshund', 'Corgi', 'Australian Shepherd', 'Boxer'
  ];

  return (
    <div className="text-center py-12 animate-fade-in">
      <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-primary to-success rounded-full flex items-center justify-center shadow-lg">
        <Heart className="w-12 h-12 text-primary-foreground" />
      </div>
      <h2 className="text-4xl font-extrabold text-foreground mb-4 font-headline tracking-tight">
        Health Insights in Every Scoop
      </h2>
      <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
        Revolutionary NIR technology analyzes your dog's waste in seconds,
        providing veterinary-grade health insights right from your daily walk.
      </p>
      <Button
        onClick={nextStage}
        size="lg"
        className="bg-gradient-to-r from-primary to-success text-primary-foreground h-14 px-8 text-lg font-semibold hover:shadow-xl transition-all transform hover:scale-105"
      >
        See How It Works
      </Button>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mx-auto mb-3">
              <Zap className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-1">5 Second Scan</h3>
            <p className="text-sm text-muted-foreground">Instant analysis</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mx-auto mb-3">
              <Cloud className="w-6 h-6 text-success" />
            </div>
            <h3 className="font-semibold text-foreground mb-1">Cloud Sync</h3>
            <p className="text-sm text-muted-foreground">Auto-backup data</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mx-auto mb-3">
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-semibold text-foreground mb-1">Vet Dashboard</h3>
            <p className="text-sm text-muted-foreground">Professional insights</p>
          </CardContent>
        </Card>
      </div>

      <div className="max-w-4xl mx-auto mt-16">
        <Card>
          <CardHeader>
            <CardTitle className="text-center text-2xl font-bold text-foreground">EVURODOG Breeds</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 text-muted-foreground">
              {breeds.map(breed => <li key={breed} className="text-center p-2 rounded-md hover:bg-secondary transition-colors">{breed}</li>)}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
