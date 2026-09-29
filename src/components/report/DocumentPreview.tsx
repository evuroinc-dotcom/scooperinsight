'use client';

import React from 'react';
import { 
  X, 
  Download, 
  Mail, 
  ShieldCheck, 
  CheckCircle2, 
  Calendar,
  User,
  Cpu,
  Activity,
  Droplets
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { NutritionalPieChart } from '@/components/charts/NutritionalPieChart';
import { BrandingBlock } from '@/components/app/BrandingBlock';
import { cn } from '@/lib/utils';

interface DocumentPreviewProps {
  isOpen: boolean;
  onClose: () => void;
  onFinalize: () => void;
  petData: any;
  petPhoto: string | null;
  hardware: any;
  insight: any;
  linerType: string;
  userName: string;
}

const CAPTURES = [
  { id: 1, time: '07:14 AM', phase: 'Morning', status: 'Optimal' },
  { id: 2, time: '01:42 PM', phase: 'Afternoon', status: 'Monitor' },
  { id: 3, time: '06:15 PM', phase: 'Evening', status: 'Optimal' },
  { id: 4, time: '11:22 PM', phase: 'Dawn', status: 'Optimal' },
];

export function DocumentPreview({ 
  isOpen, 
  onClose, 
  onFinalize, 
  petData, 
  petPhoto, 
  hardware, 
  insight, 
  linerType,
  userName 
}: DocumentPreviewProps) {
  const currentDate = new Date().toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  const hwImage = PlaceHolderImages.find(img => img.id === hardware.id);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl w-[95vw] h-[90vh] bg-slate-100 p-0 overflow-hidden flex flex-col shadow-2xl">
        <DialogTitle className="sr-only">Clinical Report Preview</DialogTitle>
        
        {/* ACTION BAR */}
        <div className="bg-white border-b border-slate-200 p-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
              <X size={20} />
            </Button>
            <span className="font-bold text-sm uppercase tracking-widest text-slate-500">Preview Mode</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={() => onFinalize()} className="rounded-full border-slate-200 hover:bg-slate-50">
               <Download size={14} className="mr-2" /> Finalize & Download
            </Button>
            <Button variant="default" size="sm" onClick={() => onFinalize()} className="rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200">
               <Mail size={14} className="mr-2" /> Share Clinical Record
            </Button>
          </div>
        </div>

        {/* DOCUMENT CONTAINER */}
        <div className="flex-grow overflow-y-auto p-8 flex justify-center custom-scrollbar">
           <div id="report-root" className="bg-white w-full max-w-[8.5in] min-h-[11in] shadow-2xl p-12 space-y-10 text-slate-900 border border-slate-200 origin-top">
              
              {/* HEADER SECTION */}
              <div className="border-b-2 border-slate-900 pb-8 flex justify-between items-start">
                 <div className="space-y-4">
                    <div className="flex flex-col">
                       <h1 className="text-2xl font-black tracking-tighter leading-none mb-1">
                          SCOOPERLEASH HARDWARE + <span className="text-burgundy">SCOOPERINSIGHT</span>
                       </h1>
                       <div className="h-1 bg-amber-500 w-24 rounded-full" />
                    </div>
                    <div className="space-y-1 text-xs font-mono uppercase tracking-widest text-slate-500">
                       <div className="flex items-center gap-2">
                          <Calendar size={12} className="text-amber-600" />
                          Registry Date: <span className="text-slate-900 font-bold">{currentDate}</span>
                       </div>
                       <div className="flex items-center gap-2">
                          <User size={12} className="text-amber-600" />
                          Authorized By: <span className="text-slate-900 font-bold">{userName.toUpperCase()}</span>
                       </div>
                    </div>
                 </div>
                 <div className="text-right space-y-2">
                    <span className="text-[10px] font-mono font-bold bg-slate-900 text-white px-3 py-1 rounded uppercase tracking-[0.2em]">Daily Wellness Report</span>
                    <p className="text-[10px] font-mono text-slate-400">ID: {insight?.id.slice(-12).toUpperCase() || 'REF-TX-004'}</p>
                 </div>
              </div>

              {/* HARDWARE SPECS (COMPACT) */}
              <div className="grid grid-cols-4 gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100 no-pdf">
                 {[
                   { l: 'Hardware', v: hardware.name, i: Cpu },
                   { l: 'SNR', v: hardware.snr, i: Activity },
                   { l: 'Range', v: hardware.range, i: ShieldCheck },
                   { l: 'Volume', v: hardware.volume, i: Droplets },
                 ].map((spec, i) => (
                   <div key={i} className="space-y-1">
                      <div className="flex items-center gap-1.5 text-slate-400">
                        <spec.i size={10} />
                        <span className="text-[8px] font-bold uppercase tracking-widest">{spec.l}</span>
                      </div>
                      <div className="text-[10px] font-bold font-mono">{spec.v}</div>
                   </div>
                 ))}
              </div>

              {/* CREDIT-CARD SIZE PROFILES */}
              <div className="grid grid-cols-2 gap-6">
                 {/* PET PHOTO CARD */}
                 <div className="relative aspect-[1.58/1] bg-slate-100 rounded-xl border-2 border-slate-200 overflow-hidden group shadow-lg">
                    {petPhoto ? (
                      <Image src={petPhoto} alt="Pet Profile" fill className="object-cover" />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center opacity-40">
                         <span className="text-4xl mb-2">🐾</span>
                         <span className="text-[8px] font-bold uppercase">Pet Registry Photo</span>
                      </div>
                    )}
                    <div className="absolute bottom-3 left-4 right-4 flex justify-between items-end">
                       <div className="text-white drop-shadow-md">
                          <h3 className="text-lg font-black tracking-tight leading-none">{petData?.name.toUpperCase() || 'BUDDY'}</h3>
                          <p className="text-[8px] font-bold uppercase tracking-widest opacity-80">{petData?.breed || 'Mixed Breed'}</p>
                       </div>
                       <div className="w-8 h-8 rounded bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white">
                          <CheckCircle2 size={16} />
                       </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                 </div>

                 {/* HARDWARE PHOTO CARD */}
                 <div className="relative aspect-[1.58/1] bg-slate-100 rounded-xl border-2 border-slate-200 overflow-hidden shadow-lg">
                    {hwImage && (
                      <Image 
                        src={hwImage.imageUrl} 
                        alt="Hardware Profile" 
                        fill 
                        className={cn("object-cover grayscale group-hover:grayscale-0", hardware.id === 'leash-primary' && "scale-[1.85]")} 
                      />
                    )}
                    <div className="absolute bottom-3 left-4 right-4 flex justify-between items-end">
                       <div className="text-white drop-shadow-md">
                          <h3 className="text-lg font-black tracking-tight leading-none">{hardware.name.toUpperCase()}</h3>
                          <p className="text-[8px] font-bold uppercase tracking-widest opacity-80">Authenticated Unit</p>
                       </div>
                       <div className="w-8 h-8 rounded bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white">
                          <ShieldCheck size={16} />
                       </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                 </div>
              </div>

              {/* REPORT BODY */}
              <div className="grid grid-cols-1 md:grid-cols-[1fr_240px] gap-12">
                 <div className="space-y-8">
                    <div className="space-y-4">
                       <div className="flex items-center gap-3">
                          <Droplets size={20} className="text-blue-600" />
                          <h2 className="text-xl font-black uppercase tracking-tighter">Hydration Analysis</h2>
                       </div>
                       <p className="text-sm leading-relaxed text-slate-600">
                          {insight?.hydrationNarrative || "Establishing hydration baseline via 128-band NIR matrix. Current specific gravity indicators show a balanced moisture profile consistent with breed-specific metabolic demands."}
                       </p>
                    </div>

                    <div className="space-y-4">
                       <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-slate-400 border-b border-slate-100 pb-2">Captures & Telemetry</h3>
                       <div className="grid grid-cols-1 gap-2">
                          {CAPTURES.map(capture => (
                            <div key={capture.id} className="flex items-center justify-between py-2 px-4 bg-slate-50 rounded-lg text-[10px] font-bold font-mono">
                               <div className="flex items-center gap-3 w-24">
                                  <span className="text-slate-400">#{capture.id}</span>
                                  <span className="text-slate-900">{capture.phase}</span>
                               </div>
                               <span className="text-slate-500">{capture.time}</span>
                               <span className={cn(
                                 "px-2 py-0.5 rounded text-[8px] uppercase tracking-widest",
                                 capture.status === 'Optimal' ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                               )}>{capture.status}</span>
                            </div>
                          ))}
                       </div>
                    </div>
                 </div>

                 <div className="flex flex-col items-center">
                    <h2 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-4">Nutritional Gradient</h2>
                    <div className="w-full aspect-square relative mb-4">
                       <NutritionalPieChart data={insight?.nutrients} />
                    </div>
                    <div className="w-full space-y-2">
                       {[
                         { l: 'Protein', c: '#3E8C74' },
                         { l: 'Lipids', c: '#EEB77E' },
                         { l: 'Carbs', c: '#6BAECF' },
                         { l: 'Fiber', c: '#A18378' },
                       ].map(legend => (
                         <div key={legend.l} className="flex items-center justify-between text-[9px] font-bold uppercase tracking-widest">
                            <div className="flex items-center gap-2">
                               <div className="w-1.5 h-1.5 rounded-full" style={{ background: legend.c }} />
                               <span className="text-slate-500">{legend.l}</span>
                            </div>
                            <span className="text-slate-900 font-mono">
                               {insight?.nutrients?.[legend.l.toLowerCase() === 'lipids' ? 'fat' : legend.l.toLowerCase()] || '25'}%
                            </span>
                         </div>
                       ))}
                    </div>
                 </div>
              </div>

              {/* FOOTER NOTE */}
              <div className="pt-12 border-t-2 border-slate-100">
                 <div className="p-6 bg-slate-900 text-white rounded-2xl flex items-start gap-4">
                    <ShieldCheck size={24} className="text-amber-500 shrink-0" />
                    <div>
                       <h4 className="text-[10px] font-bold uppercase tracking-widest mb-1 text-amber-500">Clinical Integration Note</h4>
                       <p className="text-xs leading-relaxed opacity-80 italic">
                          "This document represents a deterministic biometric proof generated via ScooperInsight® Technical Gateway. All data points were captured using NIR spectral absorbance deconvolution and authenticated via the Cloud Registry Protocol V4.2.1."
                       </p>
                    </div>
                 </div>
                 <div className="mt-8 flex justify-center grayscale opacity-30">
                    <BrandingBlock logoSize={10} hideSignature />
                 </div>
              </div>
           </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
