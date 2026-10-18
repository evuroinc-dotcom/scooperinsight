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

/**
 * EVURO INC — ScooperLeash Wired Pipeline
 * The primary hardware telemetry interface for 128-band NIR capture.
 */
export function ScanPipeline({ petId, petName }: { petId: string | null; petName: string }) {
  const { user } = useUser();
  const { state, scan, reset } = useScan(petId);
  const [householdPets, setPets] = useState<any[]>([]);
  const { phase, insight, error, elapsedMs, scanId } = state;

  useEffect(() => {
    if (user) {
      // In this prototype, we simulate fetching pets for the attribution card
      // In a production environment, this would hit the MongoDB household roster
      const mockPets = [
        { id: 'pet_1', name: 'BISCUIT' },
        { id: 'pet_2', name: 'LUNA' },
        { id: 'pet_3', name: 'MAX' }
      ];
      setPets(mockPets);
    }
  }, [user]);

  if (phase === "done" && insight && scanId) {
    const isUnconfirmed = insight.flagged || insight.geminiConfidence === 'low' || (insight.hydration?.status === 'monitor');
    // We treat 'unassigned' or 'suggested' attribution as unconfirmed
    const showAttributionCard = !petId && insight.id;

    return (
      <div className="space-y-12 animate-fade-in">
        {showAttributionCard && (
          <div className="max-w-[480px] mx-auto">
            <AttributionCard 
              sampleId={scanId}
              householdId={user?.uid || 'DEFAULT_HH'}
              attribution={{
                status: 'suggested',
                confidence: 0.78,
                candidates: householdPets.map(p => ({ dogId: p.id, probability: 0.33 }))
              }} 
              pets={householdPets} 
              onConfirmed={() => {
                // Once confirmed, we can potentially reload or update UI state
              }} 
            />
          </div>
        )}
        
        <WellnessDashboard 
          insight={insight} 
          petName={petName} 
          petBreed="Mixed Breed" 
          onReset={reset}
          isConfirmed={!showAttributionCard}
        />
      </div>
    );
  }

  return (
    <div className="space-y-8 w-full max-w-[480px] mx-auto pt-12 animate-fade-in">
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-4xl font-black tracking-tight uppercase bg-clip-text text-transparent bg-gradient-to-r from-[#1a4fd6] via-[#00e5c8] to-[#f5a623] drop-shadow-sm">
          ScooperLeash Wired
        </h1>
        <p className="text-[10px] text-[#6C8079] leading-relaxed max-w-[280px] mx-auto uppercase tracking-[0.2em] font-black opacity-60">
          Hardware Interface Layer · Protocol V4.2
        </p>
      </div>

      {/* STATUS INDICATOR BAR */}
      <div className={cn(
        "flex items-center gap-4 p-5 rounded-2xl border-2 transition-all duration-500",
        phase === 'error' ? "border-rose-500/20 bg-rose-500/5" : 
        phase === 'idle' ? "border-blue-100 bg-white" : "border-[#006699]/20 bg-[#006699]/5"
      )}>
        <div className={cn(
          "w-3 h-3 rounded-full shrink-0",
          ["connecting","scanning","uploading","processing","attributing"].includes(phase) ? "bg-[#006699] animate-pulse shadow-[0_0_10px_#006699]" :
          phase === 'done' ? "bg-emerald-500 shadow-[0_0_10px_#10b981]" : "bg-[#006699]"
        )} />
        <span className={cn(
          "text-xs font-black uppercase tracking-[0.2em] flex-1",
          phase === 'idle' ? "text-[#006699]" : "text-[#1a4fd6]"
        )}>
          {PHASE_LABELS[phase]}
        </span>
        {elapsedMs > 0 && phase !== 'idle' && (
          <span className="text-[10px] font-mono font-bold text-slate-400">
            {Math.floor(elapsedMs / 100) / 10}S
          </span>
        )}
      </div>

      {/* PRIMARY ACTION SECTION */}
      <div className="pt-4">
        {phase === "idle" && (
          <Button 
            onClick={() => scan()} 
            className="w-full h-20 bg-[#006699] hover:bg-[#005580] text-white font-black text-sm uppercase tracking-[0.2em] rounded-3xl shadow-2xl shadow-blue-900/20 transition-all hover:scale-[1.02] active:scale-95 group"
          >
            <Zap className="mr-4 w-6 h-6 fill-white group-hover:animate-pulse" />
            Initiate NIR Protocol
          </Button>
        )}
        
        {["connecting","scanning","uploading","processing","attributing"].includes(phase) && (
          <Button disabled className="w-full h-20 bg-white border-2 border-blue-100 text-[#6C8079] rounded-3xl opacity-80">
            <Loader2 className="mr-4 w-6 h-6 animate-spin text-[#006699]" />
            <span className="font-bold tracking-widest">{PHASE_LABELS[phase]}</span>
          </Button>
        )}

        {phase === 'error' && (
          <div className="space-y-4">
            <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl flex items-start gap-3">
              <AlertTriangle className="text-rose-500 shrink-0 mt-0.5" size={18} />
              <p className="text-xs font-bold text-rose-800 leading-relaxed uppercase tracking-wide">
                {error || "Hardware synchronization failed. Please verify Bluetooth state."}
              </p>
            </div>
            <Button 
              onClick={reset} 
              variant="outline" 
              className="w-full h-14 rounded-2xl font-bold uppercase tracking-widest border-slate-200"
            >
              Reset Interface
            </Button>
          </div>
        )}
      </div>

      <div className="pt-16 border-t border-[#DCEDE5] text-center opacity-40">
        <div className="flex items-center justify-center gap-2 text-[9px] font-black text-[#A18378] uppercase tracking-[0.3em]">
          <ShieldCheck size={12} className="text-[#006699]" /> 
          Encrypted Hardware Handshake · EVURO™
        </div>
      </div>
    </div>
  );
}
