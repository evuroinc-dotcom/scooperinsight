'use client';

import React, { useState } from 'react';
import { Check, FileText, Activity, BookOpen, Zap, Lock } from 'lucide-react';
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
  iconBg: string;
  price: string;
  tags: string[];
  features: { label: string; on: boolean }[];
}

const styleOptions: StyleOption[] = [
  {
    id: 'snapshot',
    title: 'Quick Snapshot',
    description: 'High-contrast minimalist overview of top-line scores.',
    icon: <Zap className="w-5 h-5 text-green-700" />,
    iconBg: 'bg-green-50',
    price: '$0 Scout',
    tags: ['Basic Scores', 'Mobile Optimized'],
    features: [
      { label: 'Top-line Scores', on: true },
      { label: 'PDF Export', on: false },
      { label: 'Vet Direct Link', on: false },
    ]
  },
  {
    id: 'journal',
    title: 'Wellness Journal',
    description: 'Narrative-driven editorial report focused on trends.',
    icon: <BookOpen className="w-5 h-5 text-blue-700" />,
    iconBg: 'bg-blue-50',
    price: '$9 Guardian',
    tags: ['Narrative Summary', 'Nutrient Sync'],
    features: [
      { label: 'Narrative Insights', on: true },
      { label: 'PDF Export', on: true },
      { label: 'Spectral Data', on: false },
    ]
  },
  {
    id: 'clinical',
    title: 'Clinical Precision',
    description: 'Vet-grade biometric density with raw NIR data.',
    icon: <Activity className="w-5 h-5 text-amber-700" />,
    iconBg: 'bg-amber-50',
    price: '$29 Elite',
    tags: ['Raw NIR Data', 'Soulbound SBT'],
    features: [
      { label: 'Full Spectral Packet', on: true },
      { label: 'Direct Vet Link', on: true },
      { label: 'Soulbound Health SBT', on: true },
    ]
  },
];

interface ReportStyleSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (style: ReportStyle) => void;
}

const BrandingBlock = ({ className }: { className?: string }) => (
  <div className={cn("flex flex-col items-center", className)}>
    <div className="relative w-16 h-16 aspect-square overflow-hidden rounded-md border border-white/10 shadow-lg">
      <Image src={LOGO_URL} alt="ScooperLeash Logo" fill className="object-cover" />
    </div>
    <div className="flex flex-col items-center relative h-[60px] justify-start">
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
      <DialogContent className="sm:max-w-[540px] bg-[#fffcf0] border-amber-100 p-0 overflow-hidden rounded-3xl">
        <div className="p-8 space-y-6">
          <DialogHeader className="text-center">
            <BrandingBlock className="mb-4 scale-75" />
            <DialogTitle className="text-2xl font-bold font-playfair text-slate-900">Format Your Report</DialogTitle>
            <DialogDescription className="text-slate-600">
              Select the health analytics format for your sharing export.
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-1 gap-3 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar">
            {styleOptions.map((option) => (
              <Card 
                key={option.id}
                className={cn(
                  "cursor-pointer transition-all border-2 relative overflow-hidden group",
                  selected === option.id 
                    ? "border-amber-500 bg-white shadow-xl ring-4 ring-amber-500/5" 
                    : "hover:border-amber-200 bg-white/60"
                )}
                onClick={() => setSelected(option.id)}
              >
                {selected === option.id && (
                  <div className="absolute top-4 right-4 bg-amber-500 text-white p-1 rounded-full">
                     <Check size={12} strokeWidth={4} />
                  </div>
                )}
                <CardContent className="p-5 space-y-4">
                  <div className="flex items-start gap-4">
                    <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-inner", option.iconBg)}>
                      {option.icon}
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-slate-900">{option.title}</h4>
                        <span className="font-mono text-[10px] font-bold text-amber-600 uppercase tracking-widest">{option.price}</span>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed">{option.description}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {option.tags.map(tag => (
                      <span key={tag} className="text-[8px] font-mono font-bold uppercase tracking-widest text-slate-400 border border-slate-200 px-2 py-0.5 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex gap-4">
                    {option.features.map(f => (
                      <div key={f.label} className={cn("flex items-center gap-1.5 text-[9px] font-bold", f.on ? "text-sage" : "text-slate-300 opacity-60")}>
                        {f.on ? <Check size={10} strokeWidth={3} /> : <Lock size={8} />}
                        {f.label}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 border-t border-amber-100 flex justify-center">
          <Button onClick={() => onSelect(selected)} className="w-full max-w-xs bg-amber-600 hover:bg-amber-700 text-white font-bold h-12 rounded-2xl shadow-lg shadow-amber-600/20">
            Format & Access Report
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
