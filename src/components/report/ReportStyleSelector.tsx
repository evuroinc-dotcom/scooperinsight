'use client';

import React, { useState } from 'react';
import { Check, FileText, Activity, BookOpen, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export type ReportStyle = 'clinical' | 'journal' | 'snapshot';

interface StyleOption {
  id: ReportStyle;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  features: string[];
}

const styleOptions: StyleOption[] = [
  {
    id: 'clinical',
    title: 'Clinical Precision',
    description: 'High-density biometric data designed for veterinary consultation.',
    icon: <Activity className="w-5 h-5" />,
    color: 'border-cyan-500 bg-cyan-500/5',
    features: ['Spectral Raw Data', 'Metabolic Markers', 'Vet-Grade Charts'],
  },
  {
    id: 'journal',
    title: 'Wellness Journal',
    description: 'Elegant, narrative-driven report focused on lifestyle and trends.',
    icon: <BookOpen className="w-5 h-5" />,
    color: 'border-orange-500 bg-orange-500/5',
    features: ['Narrative Summary', 'Behavioral Insights', 'Editorial Layout'],
  },
  {
    id: 'snapshot',
    title: 'Quick Snapshot',
    description: 'A minimalist overview of key scores and immediate actions.',
    icon: <Zap className="w-5 h-5" />,
    color: 'border-green-500 bg-green-500/5',
    features: ['Top-Line Scores', 'Immediate Alerts', 'High Contrast'],
  },
];

interface ReportStyleSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (style: ReportStyle) => void;
}

export function ReportStyleSelector({ isOpen, onClose, onSelect }: ReportStyleSelectorProps) {
  const [selected, setSelected] = useState<ReportStyle>('journal');

  const handleConfirm = () => {
    onSelect(selected);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Select Report Style</DialogTitle>
          <DialogDescription>
            Choose the format that best suits your needs for this health analytics package.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 gap-4 py-4">
          {styleOptions.map((option) => (
            <Card 
              key={option.id}
              className={cn(
                "cursor-pointer transition-all border-2",
                selected === option.id ? option.color : "hover:border-primary/20"
              )}
              onClick={() => setSelected(option.id)}
            >
              <CardContent className="p-4 flex items-start gap-4">
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
                  selected === option.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                )}>
                  {option.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-bold text-lg">{option.title}</h4>
                    {selected === option.id && <Check className="w-5 h-5 text-primary" />}
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{option.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {option.features.map(f => (
                      <Badge key={f} variant="secondary" className="text-[10px] uppercase font-mono tracking-tight">
                        {f}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleConfirm} className="px-8 font-bold">
            Continue to Share
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
