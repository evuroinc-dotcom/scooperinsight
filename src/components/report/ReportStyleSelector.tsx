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
import Image from 'next/image';

const LOGO_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9843037033-ce692.firebasestorage.app/o/Screenshot_20251002-162912.png?alt=media&token=e5c5b276-dca3-41df-9cb4-8a28bbd427e2";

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

const BrandingBlock = ({ className }: { className?: string }) => (
  <div className={cn("flex flex-col items-center", className)}>
    <div className="relative w-16 h-16">
      <Image src={LOGO_URL} alt="Logo" fill className="object-cover rounded-md" />
    </div>
    <div className="flex flex-col items-center relative h-[60px] w-full">
      <span className="text-[10px] uppercase tracking-[0.2em] text-amber-500 font-bold mt-[12px] z-10">
        Daily Wellness Index
      </span>
      <span className="text-[8px] uppercase tracking-[0.3em] text-[#39FF14] font-mono absolute top-[40px] whitespace-nowrap">
        Design by Maximuseneca
      </span>
    </div>
  </div>
);

export function ReportStyleSelector({ isOpen, onClose, onSelect }: ReportStyleSelectorProps) {
  const [selected, setSelected] = useState<ReportStyle>('journal');

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] bg-[#fffcf0] border-amber-100">
        <DialogHeader className="text-center">
          <BrandingBlock className="mb-4" />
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
