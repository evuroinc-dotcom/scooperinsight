'use client';

import React from "react";
import { useScan, type ScanPhase } from "@/hooks/useScan";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Activity, ShieldCheck, Loader2, CheckCircle2, Zap } from "lucide-react";

const PHASE_LABELS: Record<ScanPhase, string> = {
  idle:       "Ready to scan",
  connecting: "Connecting to ScooperLeash...",
  scanning:   "NIR scan in progress...",
  uploading:  "Uploading scan data...",
  processing: "Analysing with ScooperInsight...",
  done:       "Analysis complete",
  error:      "Scan failed",
};

const PHASE_COLOR: Record<ScanPhase, string> = {
  idle:       "text-slate-400",
  connecting: "text-blue-500",
  scanning:   "text-blue-500",
  uploading:  "text-amber-500",
  processing: "text-amber-500",
  done:       "text-emerald-500",
  error:      "text-rose-500",
};

interface ScanPipelineProps {
  petId:    string;
  petName:  string;
  onInsightReady?: (insight: any) => void;
}

export function ScanPipeline({ petId, petName, onInsightReady }: ScanPipelineProps) {
  const { state, scan, reset } = useScan(petId);
  const { phase, insight, error, elapsedMs } = state;

  React.useEffect(() => {
    if (phase === "done" && insight && onInsightReady) {
      onInsightReady(insight);
    }
  }, [phase, insight, onInsightReady]);

  return (
    <div className="space-y-6 w-full max-w-[440px] mx-auto">
      {/* Status Header */}
      <div className={cn(
        "flex items-center gap-4 p-4 rounded-xl border-2 transition-all",
        phase === 'error' ? "border-rose-500/20 bg-rose-500/5" : "border-slate-100 bg-white shadow-sm"
      )}>
        <div className={cn(
          "w-3 h-3 rounded-full shrink-0",
          PHASE_COLOR[phase].replace('text-', 'bg-'),
          ["connecting","scanning","uploading","processing"].includes(phase) && "animate-pulse"
        )} />
        <span className={cn("text-sm font-bold uppercase tracking-widest flex-1", PHASE_COLOR[phase])}>
          {PHASE_LABELS[phase]}
        </span>
        {elapsedMs > 0 && phase !== "idle" && (
          <span className="font-mono text-xs opacity-40">{(elapsedMs / 1000).toFixed(1)}s</span>
        )}
      </div>

      {/* Progress Steps */}
      {phase !== 'idle' && (
        <div className="flex justify-between px-2">
          {[
            { key: "connecting", label: "BLE" },
            { key: "uploading",  label: "SYNC" },
            { key: "processing", label: "AI" },
            { key: "done",       label: "READY" }
          ].map((s, i) => {
            const isDone = ["processing", "done", "error"].includes(phase) && i < 2 || (phase === "done" && i < 3) || (phase === "done" && i === 3);
            const isActive = phase === s.key;
            return (
              <div key={s.key} className="flex flex-col items-center gap-2">
                <div className={cn(
                  "w-8 h-8 rounded-full border-2 flex items-center justify-center text-[10px] font-bold transition-all",
                  isDone ? "bg-emerald-500 border-emerald-500 text-white" :
                  isActive ? "border-blue-500 text-blue-500" : "border-slate-200 text-slate-300"
                )}>
                  {isDone ? "✓" : i + 1}
                </div>
                <span className={cn(
                  "text-[8px] font-bold uppercase tracking-tighter",
                  isActive ? "text-blue-500" : "text-slate-400"
                )}>{s.label}</span>
              </div>
            );
          })}
        </div>
      )}

      {/* Result View */}
      {phase === "done" && insight && (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div className="p-5 bg-emerald-50 border border-emerald-100 rounded-2xl shadow-sm">
             <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-[0.2em]">Overall Status</span>
                <span className={cn(
                  "px-2 py-0.5 rounded text-[10px] font-bold uppercase",
                  insight.overallStatus === 'HEALTHY' ? "bg-emerald-500 text-white" : "bg-amber-500 text-white"
                )}>{insight.overallStatus}</span>
             </div>
             <div className="text-sm font-bold text-emerald-900 mb-2">{insight.summary}</div>
             <div className="space-y-2 pt-2 border-t border-emerald-100">
                {insight.recommendations.map((rec: string, i: number) => (
                  <div key={i} className="flex gap-2 items-start text-xs text-emerald-700">
                    <div className="w-1 h-1 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                    {rec}
                  </div>
                ))}
             </div>
          </div>

          <div className="p-4 bg-slate-900 text-white rounded-xl space-y-4 shadow-xl">
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-emerald-400 w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/60">Biometric Pattern</span>
            </div>
            <div className="space-y-2">
              {[
                { l: "Protein", v: insight.nutrients?.protein ?? 45 },
                { l: "Lipids", v: insight.nutrients?.fat ?? 22 },
                { l: "Wellness", v: insight.wellnessScore }
              ].map(n => (
                <div key={n.l} className="space-y-1">
                  <div className="flex justify-between text-[9px] font-bold uppercase">
                    <span className="opacity-40">{n.l}</span>
                    <span>{Math.round(n.v)}%</span>
                  </div>
                  <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-400" style={{ width: `${n.v}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Error View */}
      {phase === "error" && error && (
        <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl text-center space-y-2">
          <div className="text-xs font-bold text-rose-700 uppercase">Synchronization Failure</div>
          <div className="text-[11px] text-rose-600 leading-tight">{error}</div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="pt-2">
        {phase === "idle" && (
          <Button onClick={() => scan()} className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-xl shadow-blue-600/20">
            <Zap className="mr-2 w-4 h-4" /> Start NIR Scan
          </Button>
        )}
        {["connecting","scanning","uploading","processing"].includes(phase) && (
          <Button disabled className="w-full h-14 bg-slate-100 text-slate-400 rounded-2xl cursor-not-allowed">
            <Loader2 className="mr-2 w-4 h-4 animate-spin" /> {PHASE_LABELS[phase]}
          </Button>
        )}
        {(phase === "done" || phase === "error") && (
          <Button onClick={reset} variant="outline" className="w-full h-14 border-slate-200 text-slate-600 rounded-2xl font-bold">
            Scan New Sample
          </Button>
        )}
      </div>
    </div>
  );
}
