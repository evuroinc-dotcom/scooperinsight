'use client';

import React from "react";
import { useScan, type ScanPhase } from "@/hooks/useScan";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Loader2, Zap, ArrowRight, Activity, CheckCircle2 } from "lucide-react";
import { WellnessDashboard } from "./WellnessDashboard";
import { AttributionCard } from "./attribution/AttributionCard";
import { useCollection, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";
import { useFirebase } from "@/firebase/provider";

const PHASE_LABELS: Record<ScanPhase, string> = {
  idle:       "Ready to scan",
  connecting: "Connecting to ScooperLeash...",
  scanning:   "NIR scan in progress...",
  uploading:  "Uploading scan data...",
  attributing: "Matching dog identity...",
  processing: "Analysing with ScooperInsight...",
  done:       "Analysis complete",
  error:      "Scan failed",
};

interface ScanPipelineProps {
  petId:    string | null;
  petName:  string;
  onInsightReady?: (insight: any) => void;
}

export function ScanPipeline({ petId, petName, onInsightReady }: ScanPipelineProps) {
  const { user, firestore } = useFirebase();
  const { state, scan, reset } = useScan(petId);
  const { phase, insight, error, elapsedMs, scanId } = state;
  const [petData, setPetData] = React.useState({ name: petName, breed: 'Mixed Breed' });

  // Get other pets for attribution
  const petsRef = useMemoFirebase(() => user ? collection(firestore, 'users', user.uid, 'pets') : null, [user, firestore]);
  const { data: pets } = useCollection(petsRef);

  React.useEffect(() => {
    const saved = localStorage.getItem('si_pet');
    if (saved) setPetData(JSON.parse(saved));
  }, []);

  React.useEffect(() => {
    if (phase === "done" && insight && onInsightReady) {
      onInsightReady(insight);
    }
  }, [phase, insight, onInsightReady]);

  if (phase === "done" && insight) {
    const needsVerification = (insight as any).isConfirmed === false;
    
    return (
      <div className="space-y-12">
        {needsVerification && pets && (
          <div className="max-w-[480px] mx-auto">
            <AttributionCard 
              scan={{ id: scanId, attribution: insight }} 
              pets={pets} 
              onConfirmed={() => reset()} 
            />
          </div>
        )}
        
        <WellnessDashboard 
          insight={insight} 
          petName={petData.name} 
          petBreed={petData.breed} 
          onReset={reset}
          isConfirmed={(insight as any).isConfirmed}
        />
      </div>
    );
  }

  return (
    <div className="space-y-8 w-full max-w-[480px] mx-auto pt-12">
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-3xl font-extrabold text-[#142420] tracking-tight uppercase">Hardware connectivity</h1>
        <p className="text-[10px] text-[#6C8079] leading-relaxed max-w-[280px] mx-auto uppercase tracking-widest font-bold">
          Establishing hardware link via Web Bluetooth. Ensure your device is powered on.
        </p>
      </div>

      <div className={cn(
        "flex items-center gap-4 p-5 rounded-2xl border-2 transition-all",
        phase === 'error' ? "border-rose-500/20 bg-rose-500/5" : "border-[#DCEDE5] bg-white shadow-[0_4px_12px_rgba(46,107,84,0.04)]"
      )}>
        <div className={cn(
          "w-3 h-3 rounded-full shrink-0",
          phase === 'idle' ? "bg-slate-300" :
          ["connecting","scanning","uploading","processing","attributing"].includes(phase) ? "bg-[#3E8C74] animate-pulse" :
          phase === 'done' ? "bg-emerald-500" : "bg-rose-500"
        )} />
        <span className={cn("text-xs font-bold uppercase tracking-[0.15em] flex-1", phase === 'error' ? 'text-rose-600' : 'text-[#2E6B54]')}>
          {PHASE_LABELS[phase]}
        </span>
        {elapsedMs > 0 && phase !== "idle" && (
          <span className="font-mono text-[10px] opacity-40">{(elapsedMs / 1000).toFixed(1)}s</span>
        )}
      </div>

      {phase === "error" && error && (
        <div className="p-6 bg-rose-50 border border-rose-100 rounded-2xl space-y-2 animate-in slide-in-from-top-2">
          <div className="text-sm font-bold text-rose-600 flex items-center gap-2 uppercase tracking-widest">
            <Zap size={14} /> Pipeline Interrupted
          </div>
          <p className="text-xs text-rose-500 leading-relaxed font-bold uppercase tracking-tight">{error}</p>
        </div>
      )}

      <div className="pt-4">
        {phase === "idle" && (
          <Button onClick={() => scan()} className="w-full h-16 bg-[#3E8C74] hover:bg-[#2E6B54] text-white font-extrabold text-sm uppercase tracking-widest rounded-2xl shadow-xl transition-all transform hover:-translate-y-1 active:scale-95">
            <Zap className="mr-3 w-5 h-5 fill-white" /> Initiate NIR Protocol
          </Button>
        )}
        {["connecting","scanning","uploading","processing","attributing"].includes(phase) && (
          <Button disabled className="w-full h-16 bg-white border border-[#DCEDE5] text-[#6C8079] rounded-2xl cursor-not-allowed">
            <Loader2 className="mr-3 w-5 h-5 animate-spin" /> {PHASE_LABELS[phase]}
          </Button>
        )}
      </div>

      <div className="pt-12 border-t border-[#DCEDE5] text-center">
        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1 bg-[#A18378]/5 border border-[#A18378]/20 rounded-full text-[9px] font-bold text-[#A18378] uppercase tracking-widest">
            <ShieldCheck size={12} /> Secure Hardware Handshake
          </div>
          <p className="text-[9px] text-[#6C8079] font-bold uppercase tracking-[0.2em]">© 2026 EVURO INC · scooperleash.com</p>
        </div>
      </div>
    </div>
  );
}
