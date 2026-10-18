'use client';

import React, { useState, useEffect } from "react";
import { useScan, type ScanPhase } from "@/hooks/useScan";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Loader2, Zap, AlertTriangle, Cpu, Network, Activity } from "lucide-react";
import { WellnessDashboard } from "./WellnessDashboard";
import { AttributionCard } from "./attribution/AttributionCard";
import { useFirebase, useCollection, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";

const PHASE_LABELS: Record<ScanPhase, string> = {
  idle:       "Ready to scan",
  connecting: "Connecting to ScooperLeash...",
  scanning:   "NIR ingestion active",
  uploading:  "Syncing spectral packet",
  attributing: "Calibrating identity",
  processing: "AI synthesis in progress",
  done:       "Registry synchronized",
  error:      "Protocol interrupted"
};

interface ScanPipelineProps {
  petId?: string;
  petName?: string;
  onInsightReady?: (insight: any) => void;
}

/**
 * ScooperInsight ® — ScooperLeash Wired Gateway
 * Multicolor branding, sea-blue highlight protocol, and integrated attribution.
 */
export function ScanPipeline({ petId, petName, onInsightReady }: ScanPipelineProps) {
  const { user, firestore } = useFirebase();
  const { state, scan, reset } = useScan(petId || null);
  
  // Fetch pets for attribution card if needed
  const petsRef = useMemoFirebase(() => 
    user ? collection(firestore, "users", user.uid, "pets") : null,
    [user, firestore]
  );
  const { data: pets } = useCollection(petsRef);

  useEffect(() => {
    if (state.phase === 'done' && state.insight && onInsightReady) {
      onInsightReady(state.insight);
    }
  }, [state.phase, state.insight, onInsightReady]);

  if (state.phase === "done" && state.insight) {
    const isAttributed = state.insight.isConfirmed;
    
    // If not confirmed, we show the Attribution Card before the full dashboard
    if (!isAttributed && !petId) {
      return (
        <div className="max-w-md mx-auto space-y-8 animate-in fade-in duration-700 pt-10">
          <div className="text-center">
             <h2 className="text-2xl font-black font-syne text-white uppercase tracking-tighter mb-2">Identify Sample</h2>
             <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Biometric packet received. Select pet to finalize.</p>
          </div>
          <AttributionCard 
            sampleId={state.scanId!} 
            householdId={user?.uid!} 
            attribution={state.insight as any} 
            pets={pets || []} 
            onConfirmed={() => reset()} // Reset forces a fresh listener check in a real app
          />
        </div>
      );
    }

    return (
      <WellnessDashboard 
        insight={state.insight} 
        petName={petName || "Buddy"} 
        petBreed={state.insight.headline.split('·')[0] || "Unknown"} 
        onReset={reset}
        isConfirmed={isAttributed}
      />
    );
  }

  return (
    <div className="w-full max-w-xl mx-auto space-y-10 py-12 px-4">
      {/* SCOOPERLEASH WIRED BRANDING */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-2">
           <div className={cn("w-1.5 h-1.5 rounded-full animate-pulse shadow-[0_0_10px_#00e5c8]", state.phase === 'idle' ? 'bg-[#006699]' : 'bg-emerald-400')} />
           <span className="text-[9px] font-mono font-bold text-white/40 uppercase tracking-widest">Protocol V4.2.1</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-black font-syne tracking-tighter leading-none">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-[#00e5c8] to-amber-500">
            ScooperLeash Wired
          </span>
        </h1>
        <p className="text-[11px] uppercase tracking-[0.4em] text-slate-500 font-bold">Hardware Connectivity Layer</p>
      </div>

      {/* NIR PIPELINE VISUALIZATION */}
      <div className="relative aspect-square max-w-[320px] mx-auto group">
         {/* STATUS RING */}
         <div className={cn(
           "absolute inset-0 rounded-[48px] border-4 transition-all duration-1000",
           state.phase === 'idle' ? "border-[#006699]/20 shadow-[0_0_40px_rgba(0,102,153,0.1)]" : "border-emerald-500/20 shadow-[0_0_60px_rgba(16,185,129,0.2)]"
         )} />

         <div className="absolute inset-8 rounded-[36px] bg-slate-900 border border-white/5 shadow-2xl flex flex-col items-center justify-center p-8 overflow-hidden">
            {state.phase === 'idle' ? (
              <div className="flex flex-col items-center gap-6 animate-in fade-in zoom-in-95 duration-500">
                 <div className="w-20 h-20 rounded-3xl bg-[#006699]/10 flex items-center justify-center text-[#006699] shadow-[0_0_20px_rgba(0,102,153,0.2)] group-hover:scale-110 transition-transform">
                    <Zap size={40} />
                 </div>
                 <div className="text-center">
                    <p className="text-white font-bold text-lg mb-1 tracking-tight">System Ready</p>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">128-Band NIR Active</p>
                 </div>
              </div>
            ) : (
              <div className="flex flex-col items-center w-full gap-8">
                 {/* SPECTRAL LOAD ANIMATION */}
                 <div className="w-full flex items-end justify-center gap-1.5 h-20 px-4">
                    {Array.from({ length: 18 }).map((_, i) => (
                      <div 
                        key={i} 
                        className={cn(
                          "w-1 bg-emerald-500/40 rounded-full transition-all duration-300",
                          state.phase === 'scanning' ? "animate-bounce" : "opacity-20"
                        )}
                        style={{ 
                          height: `${Math.random() * 80 + 20}%`,
                          animationDelay: `${i * 0.05}s`
                        }} 
                      />
                    ))}
                 </div>
                 <div className="text-center">
                    <Loader2 className="animate-spin text-emerald-400 mx-auto mb-4" size={28} />
                    <p className="text-white font-bold text-sm tracking-tight">{PHASE_LABELS[state.phase]}</p>
                    <p className="text-[9px] font-mono text-slate-500 uppercase tracking-widest mt-2">
                       {state.elapsedMs > 0 ? `${(state.elapsedMs / 1000).toFixed(1)}s` : '0.0s'} / LATENCY_EST
                    </p>
                 </div>
              </div>
            )}

            {/* SCAN LINE OVERLAY */}
            {state.phase === 'scanning' && (
              <div className="absolute top-0 left-0 right-0 h-1 bg-emerald-500 shadow-[0_0_15px_#10b981] animate-scan z-20" />
            )}
         </div>

         {/* CORNER TECH DECORATIONS */}
         <div className="absolute -top-2 -left-2 p-2 bg-slate-900 border border-white/10 rounded-xl shadow-lg">
            <Cpu size={14} className="text-[#006699]" />
         </div>
         <div className="absolute -bottom-2 -right-2 p-2 bg-slate-900 border border-white/10 rounded-xl shadow-lg">
            <Network size={14} className="text-amber-500" />
         </div>
      </div>

      {/* PRIMARY ACTION */}
      <div className="flex flex-col gap-4">
        <Button 
          onClick={() => scan()} 
          disabled={state.phase !== 'idle'}
          className={cn(
            "w-full h-16 rounded-[20px] font-black text-sm uppercase tracking-[0.3em] transition-all active:scale-95 shadow-xl",
            state.phase === 'idle' 
              ? "bg-[#006699] hover:bg-[#005580] text-white shadow-[#006699]/20" 
              : "bg-slate-800 text-slate-500 cursor-not-allowed"
          )}
        >
          {state.phase === 'idle' ? "Initiate NIR Scan" : "Calibrating..."}
        </Button>

        {state.error && (
          <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3 text-red-500 animate-in shake-in">
             <AlertTriangle size={18} className="shrink-0" />
             <p className="text-xs font-bold leading-tight uppercase tracking-widest">{state.error}</p>
             <Button variant="ghost" size="sm" onClick={reset} className="ml-auto text-[10px] font-black underline p-0 h-auto">Retry</Button>
          </div>
        )}
      </div>

      {/* FOOTER METADATA */}
      <div className="pt-8 border-t border-white/5 flex justify-between items-center opacity-30 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500">
         <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
               <Activity size={16} className="text-[#006699]" />
            </div>
            <div className="flex flex-col">
               <span className="text-[8px] font-black uppercase text-white tracking-widest">Hardware Link</span>
               <span className="text-[9px] font-mono text-slate-500 tracking-tighter">USB_C_SERIAL: 0x92FB</span>
            </div>
         </div>
         <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#00e5c8]">AES-256 SECURE</span>
      </div>
    </div>
  );
}