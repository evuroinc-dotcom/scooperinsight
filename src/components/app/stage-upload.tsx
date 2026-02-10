'use client';

import { useState, useEffect } from 'react';
import { Activity, Cloud, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

type StageUploadProps = {
  nextStage: () => void;
};

export default function StageUpload({ nextStage }: StageUploadProps) {
  const [progress, setProgress] = useState(10);
  const [isUploading, setIsUploading] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setIsUploading(false);
          return 100;
        }
        return prev + Math.random() * 20;
      });
    }, 200);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!isUploading) { // When upload is complete
        const timer = setTimeout(() => {
            nextStage();
        }, 1500); // Wait for a moment
        return () => clearTimeout(timer);
    }
  }, [isUploading, nextStage]);

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      <div className="text-center mb-8">
        <Badge variant="secondary" className="bg-accent/10 text-accent mb-4">Step 3 of 4</Badge>
        <h2 className="text-3xl font-bold text-foreground mb-3 font-headline">Syncing to Cloud</h2>
        <p className="text-lg text-muted-foreground">
          Data automatically transfers via Bluetooth to your phone and cloud storage.
        </p>
      </div>
      
      <Card className="shadow-lg border-accent/50">
        <CardContent className="p-8">
          <div className="relative">
            <div className="flex items-center justify-center space-x-8">
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-secondary rounded-2xl flex items-center justify-center mb-2">
                  <Activity className="w-10 h-10 text-primary" />
                </div>
                <p className="text-sm font-medium text-foreground">Device</p>
              </div>
              
              <div className="flex-1 relative">
                {isUploading && (
                  <>
                    <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-success animate-pulse"></div>
                    <div className="absolute top-1/2 left-0 w-3 h-3 bg-primary rounded-full animate-ping"></div>
                    <div className="absolute top-1/2 right-0 w-3 h-3 bg-success rounded-full animate-ping [animation-delay:0.5s]"></div>
                  </>
                )}
              </div>
              
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-secondary rounded-2xl flex items-center justify-center mb-2">
                  <Cloud className={`w-10 h-10 ${isUploading ? 'text-success animate-bounce' : 'text-success'}`} />
                </div>
                <p className="text-sm font-medium text-foreground">Cloud</p>
              </div>
            </div>
            
            <div className="mt-8 bg-muted rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Upload Progress</span>
                <span className="text-sm font-semibold text-accent">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="w-full [&>div]:bg-gradient-to-r [&>div]:from-accent [&>div]:to-success" />
              {!isUploading && (
                <p className="text-sm text-success font-medium mt-2 flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 mr-1" />
                  Upload Complete
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
