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
  price: string;
}

const styleOptions: StyleOption[] = [
  {
    id: 'snapshot',
    title: 'Quick Snapshot',
    description: 'High-contrast minimalist overview of top-line scores.',
    icon: <Zap className="w-5 h-5" />,
    color: 'border-slate-300 bg-slate-50',
    price: '$0 Scout',
  },
  {
    id: 'journal',
    title: 'Wellness Journal',
    description: 'Narrative-driven editorial report focused on trends.',
    icon: <BookOpen className="w-5 h-5" />,
    color: 'border-orange-500/20 bg-orange-50/50',
    price: '$9 Guardian',
  },
  {
    id: 'clinical',
    title: 'Clinical Precision',
    description: 'Vet-grade biometric density with raw NIR data.',
    icon: <Activity className="w-5 h-5" />,
    color: 'border-cyan-500/20 bg-cyan-50/50',
    price: '$29 Elite',
  },
];

interface ReportStyleSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (style: ReportStyle) => void;
}

export function ReportStyleSelector({ isOpen, onClose, onSelect }: ReportStyleSelectorProps) {
  const [selected, setSelected] = useState<ReportStyle>('journal');

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] bg-[#fffcf0] border-amber-100">
        <DialogHeader className="text-center">
          <div className="flex flex-col items-center mb-4">
             <div className="font-playfair text-lg text-amber-700">Scooper<span>Insight</span></div>
             <div className="text-[8px] uppercase tracking-widest text-amber-500 font-bold mt-2">Daily Wellness Index</div>
             <div className="text-[7px] uppercase tracking-widest text-[#39FF14] mt-4 font-mono">Design by Maximuseneca</div>
          </div>
          <DialogTitle className="text-2xl font-bold font-playfair text-slate-900">Format Your Report</DialogTitle>
          <DialogDescription className="text-slate-600">
            Select the health analytics format for your sharing export.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 gap-3 py-4">
          {styleOptions.map((option) => (
            <Card 
              key={option.id}
              className={cn(
                "cursor-pointer transition-all border-2",
                selected === option.id ? "border-amber-500 bg-white shadow-md ring-2 ring-amber-500/10" : "hover:border-amber-200 bg-white/60"
              )}
              onClick={() => setSelected(option.id)}
            >
              <CardContent className="p-4 flex items-center gap-4">
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
                  selected === option.id ? "bg-amber-500 text-white" : "bg-slate-100 text-slate-400"
                )}>
                  {option.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-slate-900">{option.title}</h4>
                    <Badge variant="outline" className="text-[9px] font-mono border-amber-200">{option.price}</Badge>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{option.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <DialogFooter className="sm:justify-center">
          <Button onClick={() => onSelect(selected)} className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold h-12 rounded-xl">
            Format & Share Report
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
