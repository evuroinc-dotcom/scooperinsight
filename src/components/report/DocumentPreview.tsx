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

/**
 * ScooperInsight ® — A4 Document Preview
 * Optimized for standard A4 substrate (210mm x 297mm).
 * Features vertical scrolling for high-fidelity clinical review.
 */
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
      <DialogContent className="max-w-[960px] w-[95vw] h-[95vh] bg-slate-100 p-0 overflow-hidden flex flex-col shadow-2xl backdrop-blur-md border-slate-200">
        <DialogTitle className="sr-only">A4 Clinical Report Preview</DialogTitle>
        
        {/* ACTION BAR - FIXED AT TOP */}
        <div className="bg-white/90 backdrop-blur-xl border-b border-slate-200 p-4 flex items-center justify-between shrink-0 z-[100] shadow-sm">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full hover:bg-slate-100 h-10 w-10">
              <X size={22} className="text-slate-500" />
            </Button>
            <div className="flex flex-col">
              <span className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-400 leading-none">A4 Preview Mode</span>
              <span className="font-bold text-[11px] text-slate-600 mt-1">Daily Wellness Report Substrate</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={() => onFinalize()} className="rounded-full border-slate-200 bg-white hover:bg-slate-50 h-10 px-6 font-bold text-[11px] uppercase tracking-widest transition-all">
               <Download size={16} className="mr-2 text-slate-500" /> Download PDF
            </Button>
            <Button variant="default" size="sm" onClick={() => onFinalize()} className="rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/20 h-10 px-6 font-bold text-[11px] uppercase tracking-widest transition-all">
               <Mail size={16} className="mr-2" /> Finalize & Share
            </Button>
          </div>
        </div>

        {/* DOCUMENT VIEWPORT - SCROLLABLE AREA */}
        <div className="flex-grow overflow-y-auto p-12 flex justify-center bg-slate-200/50 custom-scrollbar">
           {/* A4 SUBSTRATE: 210mm x 297mm */}
           <div id="report-root" className="bg-white w-[210mm] min-h-[297mm] shadow-[0_30px_100px_rgba(0,0,0,0.1)] p-[20mm] space-y-12 text-slate-900 border border-white flex flex-col animate-in fade-in slide-in-from-bottom-8 duration-700 origin-top mb-20">
              
              {/* HEADER SECTION */}
              <div className="border-b-2 border-slate-900 pb-10 flex justify-between items-start">
                 <div className="space-y-6">
                    <div className="flex flex-col">
                       <h1 className="text-[26px] font-black tracking-tighter leading-none mb-2 uppercase">
                          SCOOPERLEASH HARDWARE + <span className="text-burgundy">SCOOPERINSIGHT</span>
                       </h1>
                       <div className="h-1.5 bg-amber-500 w-40 rounded-full shadow-sm" />
                    </div>
                    <div className="space-y-2 text-[11px] font-mono uppercase tracking-[0.1em] text-slate-500">
                       <div className="flex items-center gap-3">
                          <Calendar size={14} className="text-amber-600" />
                          Registry Date: <span className="text-slate-900 font-bold">{currentDate}</span>
                       </div>
                       <div className="flex items-center gap-3">
                          <User size={14} className="text-amber-600" />
                          Registry Account: <span className="text-slate-900 font-bold">{userName.toUpperCase()}</span>
                       </div>
                    </div>
                 </div>
                 <div className="text-right space-y-4">
                    <span className="text-[10px] font-mono font-bold bg-slate-900 text-white px-4 py-2 rounded uppercase tracking-[0.25em] shadow-md inline-block">Daily Wellness Report</span>
                    <p className="text-[9px] font-mono text-slate-400 uppercase">PROTOCOL_REF: {insight?.id.slice(-12).toUpperCase() || 'REF-TX-004'}</p>
                 </div>
              </div>

              {/* HARDWARE SPECS GRID */}
              <div className="grid grid-cols-4 gap-4 p-8 bg-slate-50 rounded-[24px] border border-slate-100 shadow-inner no-pdf">
                 {[
                   { l: 'Hardware', v: hardware.name, i: Cpu },
                   { l: 'SNR Ratio', v: hardware.snr, i: Activity },
                   { l: 'NIR Range', v: hardware.range, i: ShieldCheck },
                   { l: 'Volume', v: hardware.volume, i: Droplets },
                 ].map((spec, i) => (
                   <div key={i} className="space-y-2">
                      <div className="flex items-center gap-2 text-slate-400">
                        <spec.i size={14} />
                        <span className="text-[9px] font-black uppercase tracking-[0.2em]">{spec.l}</span>
                      </div>
                      <div className="text-[13px] font-black font-mono tracking-tight text-slate-900">{spec.v}</div>
                   </div>
                 ))}
              </div>

              {/* SIDE-BY-SIDE BIOMETRIC PROFILES */}
              <div className="grid grid-cols-2 gap-10">
                 {/* PET PROFILE CARD */}
                 <div className="relative aspect-[1.58/1] bg-slate-100 rounded-[20px] border-2 border-slate-200 overflow-hidden group shadow-xl transition-all duration-500 hover:shadow-2xl">
                    {petPhoto ? (
                      <Image src={petPhoto} alt="Pet Profile" fill className="object-cover" />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center opacity-20">
                         <span className="text-6xl mb-4">🐾</span>
                         <span className="text-[10px] font-black uppercase tracking-[0.3em]">Pet Registry Record</span>
                      </div>
                    )}
                    <div className="absolute bottom-5 left-6 right-6 flex justify-between items-end">
                       <div className="text-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)]">
                          <h3 className="text-2xl font-black tracking-tighter leading-none mb-1">{petData?.name.toUpperCase() || 'BUDDY'}</h3>
                          <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-90">{petData?.breed || 'Mixed Breed'}</p>
                       </div>
                       <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center text-white shadow-xl">
                          <CheckCircle2 size={24} />
                       </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                 </div>

                 {/* HARDWARE PROFILE CARD */}
                 <div className="relative aspect-[1.58/1] bg-slate-100 rounded-[20px] border-2 border-slate-200 overflow-hidden shadow-xl transition-all duration-500 hover:shadow-2xl group">
                    {hwImage && (
                      <Image 
                        src={hwImage.imageUrl} 
                        alt="Hardware Profile" 
                        fill 
                        className={cn("object-cover grayscale group-hover:grayscale-0 transition-all duration-700", hardware.id === 'leash-primary' && "scale-[1.85]")} 
                      />
                    )}
                    <div className="absolute bottom-5 left-6 right-6 flex justify-between items-end">
                       <div className="text-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)]">
                          <h3 className="text-2xl font-black tracking-tighter leading-none mb-1">{hardware.name.toUpperCase()}</h3>
                          <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-90">Authenticated Core Unit</p>
                       </div>
                       <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center text-white shadow-xl">
                          <ShieldCheck size={24} />
                       </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                 </div>
              </div>

              {/* REPORT BODY CONTENT */}
              <div className="grid grid-cols-1 md:grid-cols-[1fr_280px] gap-20 pt-6">
                 <div className="space-y-12">
                    <div className="space-y-6">
                       <div className="flex items-center gap-5">
                          <div className="p-3 bg-blue-50 rounded-xl text-blue-600 shadow-sm">
                             <Droplets size={28} />
                          </div>
                          <h2 className="text-2xl font-black uppercase tracking-tighter text-slate-900">Hydration Analysis</h2>
                       </div>
                       <p className="text-lg leading-relaxed text-slate-600 font-medium">
                          {insight?.hydrationNarrative || "Establishing hydration baseline via 128-band NIR matrix. Current specific gravity indicators show a balanced moisture profile consistent with breed-specific metabolic demands for a pet of this age and activity level. Stable transit scores observed across all temporal checkpoints."}
                       </p>
                    </div>

                    <div className="space-y-8">
                       <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-400 border-b border-slate-100 pb-4 flex items-center justify-between">
                          <span>TEMPORAL CAPTURES & TELEMETRY</span>
                          <span className="text-amber-500 font-mono font-black">COUNT: {CAPTURES.length}</span>
                       </h3>
                       <div className="grid grid-cols-1 gap-4">
                          {CAPTURES.map(capture => (
                            <div key={capture.id} className="flex items-center justify-between py-4 px-8 bg-slate-50 rounded-2xl text-[12px] font-bold font-mono group hover:bg-slate-100 transition-all cursor-default border border-transparent hover:border-slate-200">
                               <div className="flex items-center gap-6 w-40">
                                  <span className="text-slate-300">REF_{capture.id.toString().padStart(2, '0')}</span>
                                  <span className="text-slate-900 uppercase tracking-widest">{capture.phase}</span>
                               </div>
                               <span className="text-slate-500">{capture.time}</span>
                               <span className={cn(
                                 "px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm border",
                                 capture.status === 'Optimal' ? "bg-emerald-500 border-emerald-400 text-white" : "bg-amber-500 border-amber-400 text-white"
                               )}>{capture.status}</span>
                            </div>
                          ))}
                       </div>
                    </div>
                 </div>

                 {/* RIGHT SIDEBAR: NUTRITIONAL GRADIENT */}
                 <div className="flex flex-col items-center pt-2">
                    <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-400 mb-8">Nutritional Gradient</h2>
                    <div className="w-full aspect-square relative mb-10 p-2 bg-slate-50 rounded-[40px] shadow-inner">
                       <NutritionalPieChart data={insight?.nutrients} />
                    </div>
                    <div className="w-full space-y-4 px-2">
                       {[
                         { l: 'Protein', c: '#3E8C74' },
                         { l: 'Lipids', c: '#EEB77E' },
                         { l: 'Carbs', c: '#6BAECF' },
                         { l: 'Fiber', c: '#A18378' },
                       ].map(legend => (
                         <div key={legend.l} className="flex items-center justify-between text-[11px] font-black uppercase tracking-[0.15em]">
                            <div className="flex items-center gap-4">
                               <div className="w-3 h-3 rounded-full shadow-sm" style={{ background: legend.c }} />
                               <span className="text-slate-500">{legend.l}</span>
                            </div>
                            <span className="text-slate-900 font-mono text-sm">
                               {insight?.nutrients?.[legend.l.toLowerCase() === 'lipids' ? 'fat' : legend.l.toLowerCase()] || '25'}%
                            </span>
                         </div>
                       ))}
                    </div>
                 </div>
              </div>

              {/* FOOTER NOTE - PUSHED TO BOTTOM OF A4 */}
              <div className="mt-auto pt-16 border-t-2 border-slate-100">
                 <div className="p-10 bg-slate-900 text-white rounded-[32px] flex items-start gap-8 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                    <div className="p-4 bg-white/10 rounded-2xl shrink-0">
                       <ShieldCheck size={32} className="text-amber-500" />
                    </div>
                    <div className="space-y-3">
                       <h4 className="text-[12px] font-black uppercase tracking-[0.3em] text-amber-500">Registry Integrity Statement</h4>
                       <p className="text-[13px] leading-relaxed opacity-80 italic font-medium">
                          "This A4 Document represents a deterministic biometric proof generated via ScooperInsight® Technical Gateway. All data points were captured using 128-band NIR spectral absorbance deconvolution and authenticated via the Cloud Registry Protocol V4.2.1 for clinical veterinary review."
                       </p>
                    </div>
                 </div>
                 <div className="mt-12 flex flex-col items-center gap-4 grayscale opacity-20 transition-all hover:opacity-100 cursor-default">
                    <BrandingBlock logoSize={12} hideSignature />
                    <span className="text-[10px] font-mono font-bold tracking-[0.6em] uppercase">Authenticated via scooperleash.com</span>
                 </div>
              </div>
           </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
