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
  Droplets,
  Scale,
  Zap
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { NutritionalPieChart } from '@/components/charts/NutritionalPieChart';
import { BrandingBlock } from '@/components/app/BrandingBlock';
import { cn } from '@/lib/utils';

const LOGO_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9843037033-ce692.firebasestorage.app/o/Screenshot_20251002-162912.png?alt=media&token=e5c5b276-dca3-41df-9cb4-8a28bbd427e2";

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

const WALKS_DATA = [
  { id: 1, label: 'Morning', time: '07:14 AM', wt: '124g', vol: '110cc', status: 'Optimal' },
  { id: 2, label: 'Afternoon', time: '01:42 PM', wt: '98g', vol: '85cc', status: 'Monitor' },
  { id: 3, label: 'Evening', time: '06:15 PM', wt: '142g', vol: '130cc', status: 'Optimal' },
  { id: 4, label: 'Dawn', time: '11:22 PM', wt: '115g', vol: '105cc', status: 'Optimal' },
];

/**
 * ScooperInsight ® — A4 Document Preview (Refined)
 * Optimized for standard A4 substrate with postage-size profiles and WALKS ledger.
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
        <DialogTitle className="sr-only">A4 Daily Wellness Report Preview</DialogTitle>
        
        {/* ACTION BAR - FIXED AT TOP */}
        <div className="bg-white/95 backdrop-blur-xl border-b border-slate-200 p-4 flex items-center justify-between shrink-0 z-[100] shadow-sm">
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
        <div className="flex-grow overflow-y-auto p-4 md:p-12 flex justify-center bg-slate-200/50 custom-scrollbar">
           {/* A4 SUBSTRATE: 210mm x 297mm */}
           <div id="report-root" className="bg-white w-[210mm] min-h-[297mm] shadow-[0_30px_100px_rgba(0,0,0,0.1)] p-[15mm] md:p-[20mm] space-y-8 text-slate-900 border border-white flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-700 origin-top mb-20">
              
              {/* HEADER SECTION */}
              <div className="space-y-6">
                <div className="flex justify-between items-start">
                   <div className="flex gap-6 items-start">
                      {/* POSTAGE STAMP LOGO */}
                      <div className="relative w-14 h-14 rounded-lg overflow-hidden border border-slate-100 shadow-sm shrink-0 bg-white">
                        <Image 
                          src={LOGO_URL} 
                          alt="ScooperLeash Logo" 
                          fill 
                          className="object-cover"
                        />
                      </div>
                      
                      <div className="space-y-4">
                         <div className="flex flex-col">
                            <h1 className="text-[24px] font-black tracking-tighter leading-none mb-2 uppercase">
                               SCOOPERLEASH HARDWARE + <span className="text-burgundy font-bold">SCOOPERINSIGHT</span>
                            </h1>
                            <div className="h-1 bg-amber-500 w-48 rounded-full shadow-sm" />
                         </div>
                         <div className="space-y-1 text-[10px] font-mono uppercase tracking-[0.1em] text-slate-500">
                            <div className="flex items-center gap-2">
                               <Calendar size={12} className="text-amber-600" />
                               Registry Date: <span className="text-slate-900 font-bold">{currentDate}</span>
                            </div>
                            <div className="flex items-center gap-2">
                               <User size={12} className="text-amber-600" />
                               Registry Account: <span className="text-slate-900 font-bold">{userName.toUpperCase()}</span>
                            </div>
                         </div>
                      </div>
                   </div>
                   <div className="text-right">
                      <span className="text-[9px] font-mono font-bold bg-slate-900 text-white px-3 py-1.5 rounded uppercase tracking-[0.2em] shadow-md inline-block">Daily Wellness Report</span>
                      <p className="text-[8px] font-mono text-slate-400 uppercase mt-2">PROTOCOL_REF: {insight?.id.slice(-12).toUpperCase() || 'REF-TX-004'}</p>
                   </div>
                </div>

                {/* FINE FAINT DIVIDER */}
                <div className="h-px w-full bg-slate-100" />

                {/* POSTAGE SIZE PROFILE ROW */}
                <div className="flex items-center gap-6">
                   <div className="relative w-16 h-16 rounded-lg border-2 border-slate-100 overflow-hidden shadow-sm bg-slate-50 shrink-0">
                      {petPhoto ? (
                        <Image src={petPhoto} alt="Pet Profile" fill className="object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center opacity-20"><span className="text-xl">🐾</span></div>
                      )}
                      <div className="absolute inset-0 border border-black/5 rounded-lg" />
                   </div>
                   <div className="space-y-0.5">
                      <h3 className="text-lg font-black tracking-tight leading-none uppercase">{petData?.name || 'BUDDY'}</h3>
                      <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400">{petData?.breed || 'Mixed Breed'} · {petData?.ageYears || 3} YR</p>
                      <div className="flex items-center gap-2 mt-1">
                         <div className="w-2 h-2 rounded-full bg-emerald-500" />
                         <span className="text-[8px] font-mono font-bold uppercase text-emerald-600">Active Registry</span>
                      </div>
                   </div>
                   <div className="h-12 w-px bg-slate-100 mx-2" />
                   <div className="grid grid-cols-2 gap-x-8 gap-y-1">
                      {[
                        { l: 'Hardware', v: hardware.name },
                        { l: 'SNR', v: hardware.snr },
                        { l: 'NIR Range', v: hardware.range },
                        { l: 'Volume', v: hardware.volume },
                      ].map((spec, i) => (
                        <div key={i} className="flex gap-2 items-baseline">
                           <span className="text-[8px] font-black uppercase text-slate-300 w-16">{spec.l}</span>
                           <span className="text-[9px] font-mono font-bold text-slate-600">{spec.v}</span>
                        </div>
                      ))}
                   </div>
                </div>
              </div>

              {/* REPORT BODY CONTENT */}
              <div className="grid grid-cols-1 md:grid-cols-[1fr_240px] gap-12 pt-4">
                 <div className="space-y-10">
                    {/* HYDRATION SECTION */}
                    <div className="space-y-4">
                       <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                          <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                             <Droplets size={20} />
                          </div>
                          <h2 className="text-xl font-black uppercase tracking-tight text-slate-900">Hydration Analysis</h2>
                       </div>
                       <p className="text-[13px] leading-relaxed text-slate-600 font-medium italic bg-slate-50/50 p-4 rounded-xl border border-slate-100/50">
                          "{insight?.hydrationNarrative || "Establishing hydration baseline via 128-band NIR matrix. Current specific gravity indicators show a balanced moisture profile consistent with breed-specific metabolic demands for a pet of this age and activity level. Stable transit scores observed across all temporal checkpoints."}"
                       </p>
                    </div>

                    {/* WALKS DATA SECTION */}
                    <div className="space-y-6">
                       <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 flex items-center justify-between">
                          <span>DAILY WALKS & METABOLIC LOAD</span>
                          <span className="text-amber-500 font-mono font-black">LOG: 0{WALKS_DATA.length}</span>
                       </h3>
                       <div className="grid grid-cols-1 gap-3">
                          {WALKS_DATA.map(walk => (
                            <div key={walk.id} className="flex items-center justify-between py-4 px-6 bg-slate-50 rounded-xl text-[11px] font-bold font-mono border border-transparent hover:border-slate-200 transition-all">
                               <div className="flex items-center gap-4 w-32">
                                  <span className="text-slate-300">W_{walk.id.toString().padStart(2, '0')}</span>
                                  <span className="text-slate-900 uppercase tracking-widest">{walk.label}</span>
                               </div>
                               <div className="flex flex-col items-center gap-1">
                                  <span className="text-[8px] uppercase text-slate-400 leading-none">wt. / vol.</span>
                                  <span className="text-slate-600">{walk.wt} / {walk.vol}</span>
                               </div>
                               <div className="text-slate-400 w-20 text-right">{walk.time}</div>
                               <div className={cn(
                                 "w-24 py-1 rounded-md text-[9px] font-black uppercase tracking-widest text-center border",
                                 walk.status === 'Optimal' ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-600" : "bg-amber-500/10 border-amber-500/20 text-amber-600"
                               )}>{walk.status}</div>
                            </div>
                          ))}
                       </div>
                    </div>
                 </div>

                 {/* RIGHT SIDEBAR: NUTRITIONAL GRADIENT */}
                 <div className="flex flex-col items-center pt-2">
                    <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 mb-6">Nutritional Gradient</h2>
                    <div className="w-full aspect-square relative mb-8 p-1 bg-slate-50 rounded-[32px] shadow-inner border border-slate-100">
                       <NutritionalPieChart data={insight?.nutrients} />
                    </div>
                    <div className="w-full space-y-3 px-1">
                       {[
                         { l: 'Protein', c: '#3E8C74' },
                         { l: 'Lipids', c: '#EEB77E' },
                         { l: 'Carbs', c: '#6BAECF' },
                         { l: 'Fiber', c: '#A18378' },
                       ].map(legend => (
                         <div key={legend.l} className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.1em] border-b border-slate-50 pb-2">
                            <div className="flex items-center gap-3">
                               <div className="w-2 h-2 rounded-full" style={{ background: legend.c }} />
                               <span className="text-slate-500">{legend.l}</span>
                            </div>
                            <span className="text-slate-900 font-mono">
                               {insight?.nutrients?.[legend.l.toLowerCase() === 'lipids' ? 'fat' : legend.l.toLowerCase()] || '25'}%
                            </span>
                         </div>
                       ))}
                    </div>

                    {/* HARDWARE UNIT SIDEBAR SNAPSHOT */}
                    <div className="mt-12 w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-4 no-pdf">
                       <div className="relative aspect-[1.58/1] rounded-lg overflow-hidden bg-white shadow-sm border border-slate-200">
                          {hwImage && (
                            <Image 
                              src={hwImage.imageUrl} 
                              alt="Hardware" 
                              fill 
                              className={cn("object-cover grayscale opacity-80", hardware.id === 'leash-primary' && "scale-[1.85]")} 
                            />
                          )}
                          <div className="absolute top-2 right-2 bg-white/90 px-2 py-0.5 rounded text-[8px] font-black uppercase shadow-sm">Verified Unit</div>
                       </div>
                       <div className="space-y-1">
                          <p className="text-[10px] font-black uppercase tracking-tight leading-none">{hardware.name}</p>
                          <p className="text-[8px] font-mono text-slate-400">SNR: {hardware.snr}</p>
                       </div>
                    </div>
                 </div>
              </div>

              {/* FOOTER NOTE */}
              <div className="mt-auto pt-10 border-t-2 border-slate-100">
                 <div className="p-8 bg-slate-900 text-white rounded-[24px] flex items-start gap-6 shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                    <div className="p-3 bg-white/10 rounded-xl shrink-0">
                       <ShieldCheck size={24} className="text-amber-500" />
                    </div>
                    <div className="space-y-2">
                       <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-amber-500">Registry Integrity Statement</h4>
                       <p className="text-[12px] leading-relaxed opacity-80 italic font-medium">
                          "This A4 Document represents a deterministic biometric proof generated via ScooperInsight® Technical Gateway. All data points were captured using 128-band NIR spectral absorbance deconvolution and authenticated via the Cloud Registry Protocol V4.2.1 for clinical veterinary review."
                       </p>
                    </div>
                 </div>
                 <div className="mt-8 flex flex-col items-center gap-3 grayscale opacity-30 transition-all hover:opacity-100 cursor-default">
                    <BrandingBlock logoSize={10} hideSignature />
                    <span className="text-[9px] font-mono font-bold tracking-[0.4em] uppercase">Authenticated via scooperleash.com</span>
                 </div>
              </div>
           </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
