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
      <DialogContent className="max-w-[1000px] w-[95vw] h-[95vh] bg-slate-200/50 p-0 overflow-hidden flex flex-col shadow-2xl backdrop-blur-sm">
        <DialogTitle className="sr-only">A4 Clinical Report Preview</DialogTitle>
        
        {/* ACTION BAR */}
        <div className="bg-white/80 backdrop-blur-md border-b border-slate-200 p-4 flex items-center justify-between shrink-0 z-[100]">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
              <X size={20} />
            </Button>
            <span className="font-bold text-[10px] uppercase tracking-widest text-slate-500">A4 Substrate Preview</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={() => onFinalize()} className="rounded-full border-slate-200 hover:bg-slate-50 h-9 font-bold text-[11px] uppercase tracking-widest">
               <Download size={14} className="mr-2" /> Finalize & Download
            </Button>
            <Button variant="default" size="sm" onClick={() => onFinalize()} className="rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200 h-9 font-bold text-[11px] uppercase tracking-widest">
               <Mail size={14} className="mr-2" /> Share Clinical Record
            </Button>
          </div>
        </div>

        {/* DOCUMENT CONTAINER (A4 SCROLLABLE) */}
        <div className="flex-grow overflow-y-auto p-12 flex justify-center bg-slate-200/30 custom-scrollbar">
           {/* A4 BOX: 210mm x 297mm */}
           <div id="report-root" className="bg-white w-[210mm] min-h-[297mm] shadow-[0_0_50px_rgba(0,0,0,0.1)] p-[25mm] space-y-12 text-slate-900 border border-slate-100 flex flex-col animate-in fade-in zoom-in-95 duration-500 origin-top mb-12">
              
              {/* HEADER SECTION */}
              <div className="border-b-2 border-slate-900 pb-10 flex justify-between items-start">
                 <div className="space-y-5">
                    <div className="flex flex-col">
                       <h1 className="text-2xl font-black tracking-tighter leading-none mb-1 uppercase">
                          SCOOPERLEASH HARDWARE + <span className="text-burgundy">SCOOPERINSIGHT</span>
                       </h1>
                       <div className="h-1.5 bg-amber-500 w-32 rounded-full" />
                    </div>
                    <div className="space-y-1.5 text-xs font-mono uppercase tracking-[0.1em] text-slate-500">
                       <div className="flex items-center gap-3">
                          <Calendar size={13} className="text-amber-600" />
                          Registry Date: <span className="text-slate-900 font-bold">{currentDate}</span>
                       </div>
                       <div className="flex items-center gap-3">
                          <User size={13} className="text-amber-600" />
                          Registry Account: <span className="text-slate-900 font-bold">{userName.toUpperCase()}</span>
                       </div>
                    </div>
                 </div>
                 <div className="text-right space-y-3">
                    <span className="text-[10px] font-mono font-bold bg-slate-900 text-white px-4 py-1.5 rounded uppercase tracking-[0.2em] shadow-sm">Daily Wellness Report</span>
                    <p className="text-[10px] font-mono text-slate-400">PROTO_REF: {insight?.id.slice(-12).toUpperCase() || 'REF-TX-004'}</p>
                 </div>
              </div>

              {/* HARDWARE SPECS (GRID) */}
              <div className="grid grid-cols-4 gap-6 p-6 bg-slate-50 rounded-2xl border border-slate-100 no-pdf">
                 {[
                   { l: 'Hardware', v: hardware.name, i: Cpu },
                   { l: 'SNR Ratio', v: hardware.snr, i: Activity },
                   { l: 'NIR Range', v: hardware.range, i: ShieldCheck },
                   { l: 'Volume', v: hardware.volume, i: Droplets },
                 ].map((spec, i) => (
                   <div key={i} className="space-y-1.5">
                      <div className="flex items-center gap-2 text-slate-400">
                        <spec.i size={12} />
                        <span className="text-[9px] font-black uppercase tracking-[0.15em]">{spec.l}</span>
                      </div>
                      <div className="text-xs font-bold font-mono tracking-tight">{spec.v}</div>
                   </div>
                 ))}
              </div>

              {/* SIDE-BY-SIDE PROFILES (CREDIT CARD RATIO: 1.58:1) */}
              <div className="grid grid-cols-2 gap-8">
                 {/* PET PROFILE */}
                 <div className="relative aspect-[1.58/1] bg-slate-100 rounded-2xl border-2 border-slate-200 overflow-hidden group shadow-xl transition-transform hover:scale-[1.02] duration-500">
                    {petPhoto ? (
                      <Image src={petPhoto} alt="Pet Profile" fill className="object-cover" />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center opacity-30">
                         <span className="text-5xl mb-3">🐾</span>
                         <span className="text-[9px] font-black uppercase tracking-widest">Pet Registry Record</span>
                      </div>
                    )}
                    <div className="absolute bottom-4 left-5 right-5 flex justify-between items-end">
                       <div className="text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                          <h3 className="text-xl font-black tracking-tighter leading-none mb-1">{petData?.name.toUpperCase() || 'BUDDY'}</h3>
                          <p className="text-[9px] font-bold uppercase tracking-widest opacity-90">{petData?.breed || 'Mixed Breed'}</p>
                       </div>
                       <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white shadow-lg">
                          <CheckCircle2 size={20} />
                       </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                 </div>

                 {/* HARDWARE PROFILE */}
                 <div className="relative aspect-[1.58/1] bg-slate-100 rounded-2xl border-2 border-slate-200 overflow-hidden shadow-xl transition-transform hover:scale-[1.02] duration-500 group">
                    {hwImage && (
                      <Image 
                        src={hwImage.imageUrl} 
                        alt="Hardware Profile" 
                        fill 
                        className={cn("object-cover grayscale group-hover:grayscale-0 transition-all duration-700", hardware.id === 'leash-primary' && "scale-[1.85]")} 
                      />
                    )}
                    <div className="absolute bottom-4 left-5 right-5 flex justify-between items-end">
                       <div className="text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                          <h3 className="text-xl font-black tracking-tighter leading-none mb-1">{hardware.name.toUpperCase()}</h3>
                          <p className="text-[9px] font-bold uppercase tracking-widest opacity-90">Authenticated Core Unit</p>
                       </div>
                       <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white shadow-lg">
                          <ShieldCheck size={20} />
                       </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                 </div>
              </div>

              {/* REPORT BODY */}
              <div className="grid grid-cols-1 md:grid-cols-[1fr_260px] gap-16 pt-4">
                 <div className="space-y-10">
                    <div className="space-y-5">
                       <div className="flex items-center gap-4">
                          <div className="p-2.5 bg-blue-50 rounded-lg text-blue-600">
                             <Droplets size={24} />
                          </div>
                          <h2 className="text-2xl font-black uppercase tracking-tighter">Hydration Analysis</h2>
                       </div>
                       <p className="text-base leading-relaxed text-slate-600 font-medium">
                          {insight?.hydrationNarrative || "Establishing hydration baseline via 128-band NIR matrix. Current specific gravity indicators show a balanced moisture profile consistent with breed-specific metabolic demands for a pet of this age and activity level."}
                       </p>
                    </div>

                    <div className="space-y-6">
                       <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 border-b border-slate-100 pb-3 flex items-center justify-between">
                          <span>TEMPORAL CAPTURES & TELEMETRY</span>
                          <span className="text-amber-500 font-mono">COUNT: {CAPTURES.length}</span>
                       </h3>
                       <div className="grid grid-cols-1 gap-3">
                          {CAPTURES.map(capture => (
                            <div key={capture.id} className="flex items-center justify-between py-3.5 px-6 bg-slate-50/80 rounded-xl text-[11px] font-bold font-mono group hover:bg-slate-100 transition-colors">
                               <div className="flex items-center gap-4 w-32">
                                  <span className="text-slate-300">REF_{capture.id.toString().padStart(2, '0')}</span>
                                  <span className="text-slate-900 uppercase tracking-widest">{capture.phase}</span>
                               </div>
                               <span className="text-slate-500">{capture.time}</span>
                               <span className={cn(
                                 "px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest shadow-sm",
                                 capture.status === 'Optimal' ? "bg-emerald-500 text-white" : "bg-amber-500 text-white"
                               )}>{capture.status}</span>
                            </div>
                          ))}
                       </div>
                    </div>
                 </div>

                 <div className="flex flex-col items-center pt-2">
                    <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 mb-6">Nutritional Gradient</h2>
                    <div className="w-full aspect-square relative mb-8">
                       <NutritionalPieChart data={insight?.nutrients} />
                    </div>
                    <div className="w-full space-y-3">
                       {[
                         { l: 'Protein', c: '#3E8C74' },
                         { l: 'Lipids', c: '#EEB77E' },
                         { l: 'Carbs', c: '#6BAECF' },
                         { l: 'Fiber', c: '#A18378' },
                       ].map(legend => (
                         <div key={legend.l} className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.1em]">
                            <div className="flex items-center gap-3">
                               <div className="w-2 h-2 rounded-full" style={{ background: legend.c }} />
                               <span className="text-slate-500">{legend.l}</span>
                            </div>
                            <span className="text-slate-900 font-mono text-xs">
                               {insight?.nutrients?.[legend.l.toLowerCase() === 'lipids' ? 'fat' : legend.l.toLowerCase()] || '25'}%
                            </span>
                         </div>
                       ))}
                    </div>
                 </div>
              </div>

              {/* FOOTER NOTE (PUSHED TO BOTTOM) */}
              <div className="mt-auto pt-12 border-t-2 border-slate-100">
                 <div className="p-8 bg-slate-900 text-white rounded-3xl flex items-start gap-6 shadow-2xl">
                    <div className="p-3 bg-white/10 rounded-2xl">
                       <ShieldCheck size={28} className="text-amber-500 shrink-0" />
                    </div>
                    <div>
                       <h4 className="text-[11px] font-black uppercase tracking-[0.3em] mb-2 text-amber-500">Registry Integrity Statement</h4>
                       <p className="text-xs leading-relaxed opacity-80 italic font-medium">
                          "This A4 Document represents a deterministic biometric proof generated via ScooperInsight® Technical Gateway. All data points were captured using 128-band NIR spectral absorbance deconvolution and authenticated via the Cloud Registry Protocol V4.2.1 for clinical veterinary review."
                       </p>
                    </div>
                 </div>
                 <div className="mt-10 flex flex-col items-center gap-2 grayscale opacity-20">
                    <BrandingBlock logoSize={10} hideSignature />
                    <span className="text-[8px] font-mono font-bold tracking-[0.5em] uppercase">Authenticated via scooperleash.com</span>
                 </div>
              </div>
           </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
