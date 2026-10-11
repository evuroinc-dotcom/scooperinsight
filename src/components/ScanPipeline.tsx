'use client';

import React, { useState, useEffect } from "react";
import { useScan, type ScanPhase } from "@/hooks/useScan";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Loader2, Zap, AlertTriangle } from "lucide-react";
import { WellnessDashboard } from "./WellnessDashboard";
import { AttributionCard } from "./attribution/AttributionCard";
import { useUser } from "@/firebase";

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

export function ScanPipeline({ petId, petName }: { petId: string | null; petName: string }) {
  const { user } = useUser();
  const { state, scan, reset } = useScan(petId);
  const [householdPets, setPets] = useState([]);
  const { phase, insight, error, elapsedMs, scanId } = state;

  useEffect(() => {
    if (user) {
      // Mock fetch pets for this prototype turn
      fetch(`/api/households/DEFAULT/pets`)
        .then(res => res.json())
        .then(data => setPets(data.pets || []));
    }
  }, [user]);

  if (phase === "done" && insight) {
    const isUnconfirmed = insight.attribution?.status !== 'confirmed';
    
    return (
      <div className="space-y-12">
        {isUnconfirmed && (
          <div className="max-w-[480px] mx-auto">
            <AttributionCard 
              scan={{ id: scanId, attribution: insight.attribution }} 
              pets={householdPets} 
              onConfirmed={() => reset()} 
            />
          </div>
        )}
        
        <WellnessDashboard 
          insight={insight} 
          petName={petName} 
          petBreed="Mixed Breed" 
          onReset={reset}
          isConfirmed={!isUnconfirmed}
        />
      </div>
    );
  }

  return (
    <div className="space-y-8 w-full max-w-[480px] mx-auto pt-12">
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-3xl font-extrabold tracking-tight uppercase bg-clip-text text-transparent bg-gradient-to-r from-[#1a4fd6] via-[#00e5c8] to-[#f5a623]">
          ScooperLeash Wired
        </h1>
        <p className="text-[10px] text-[#6C8079] leading-relaxed max-w-[280px] mx-auto uppercase tracking-widest font-bold">
          Establishing hardware link via Web Bluetooth. Ensure your device is powered on.
        </p>
      </div>

      <div className={cn(
        "flex items-center gap-4 p-5 rounded-2xl border-2 transition-all",
        phase === 'error' ? "border-rose-500/20 bg-rose-500/5" : "border-blue-100 bg-white"
      )}>
        <div className={cn(
          "w-3 h-3 rounded-full shrink-0",
          ["connecting","scanning","uploading","processing","attributing"].includes(phase) ? "bg-[#1a4fd6] animate-pulse shadow-[0_0_8px_rgba(26,79,214,0.5)]" :
          phase === 'done' ? "bg-emerald-500" : "bg-blue-600"
        )} />
        <span className={cn(
          "text-xs font-bold uppercase tracking-[0.15em] flex-1",
          phase === 'idle' ? "text-[#006699]" : "text-[#1a4fd6]"
        )}>
          {PHASE_LABELS[phase]}
        </span>
      </div>

      <div className="pt-4">
        {phase === "idle" && (
          <Button onClick={() => scan()} className="w-full h-16 bg-[#006699] hover:bg-[#005580] text-white font-extrabold text-sm uppercase tracking-widest rounded-2xl shadow-xl shadow-blue-900/10">
            <Zap className="mr-3 w-5 h-5 fill-white" /> Initiate NIR Protocol
          </Button>
        )}
        {["connecting","scanning","uploading","processing","attributing"].includes(phase) && (
          <Button disabled className="w-full h-16 bg-white border border-blue-100 text-[#6C8079] rounded-2xl">
            <Loader2 className="mr-3 w-5 h-5 animate-spin" /> {PHASE_LABELS[phase]}
          </Button>
        )}
      </div>

      <div className="pt-12 border-t border-[#DCEDE5] text-center opacity-40">
        <div className="flex items-center justify-center gap-2 text-[9px] font-bold text-[#A18378] uppercase tracking-widest">
          <ShieldCheck size={12} /> Secure Hardware Handshake · Evuro™ Tech
        </div>
      </div>
    </div>
  );
}
