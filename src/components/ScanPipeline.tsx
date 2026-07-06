'use client';

import React from "react";
import { useScan, type ScanPhase } from "@/hooks/useScan";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Loader2, Zap, ArrowRight, Apple, Activity } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';
import Link from 'next/link';
import { Badge } from "@/components/ui/badge";

const PHASE_LABELS: Record<ScanPhase, string> = {
  idle:       "Ready to scan",
  connecting: "Connecting to ScooperLeash...",
  scanning:   "NIR scan in progress...",
  uploading:  "Uploading scan data...",
  processing: "Analysing with ScooperInsight...",
  done:       "Analysis complete",
  error:      "Scan failed",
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
        phase === 'error' ? "border-rose-500/20 bg-rose-500/5" : "border-[#00e5c8]/20 bg-[#060b0d] shadow-[0_0_20px_rgba(0,229,200,0.05)]"
      )}>
        <div className={cn(
          "w-3 h-3 rounded-full shrink-0",
          phase === 'idle' ? "bg-slate-700" :
          ["connecting","scanning","uploading","processing"].includes(phase) ? "bg-[#00e5c8] animate-pulse" :
          phase === 'done' ? "bg-emerald-500" : "bg-rose-500"
        )} />
        <span className={cn("text-xs font-bold uppercase tracking-[0.15em] flex-1", phase === 'error' ? 'text-rose-400' : 'text-[#00e5c8]')}>
          {PHASE_LABELS[phase]}
        </span>
        {elapsedMs > 0 && phase !== "idle" && (
          <span className="font-mono text-[10px] opacity-40">{(elapsedMs / 1000).toFixed(1)}s</span>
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
                  "w-8 h-8 rounded-full border flex items-center justify-center text-[10px] font-bold transition-all",
                  isDone ? "bg-emerald-500/20 border-emerald-500 text-emerald-400" :
                  isActive ? "bg-[#00e5c8]/20 border-[#00e5c8] text-[#00e5c8]" : "border-slate-800 text-slate-700"
                )}>
                  {isDone ? "✓" : i + 1}
                </div>
                <span className={cn(
                  "text-[8px] font-bold uppercase tracking-widest",
                  isActive ? "text-[#00e5c8]" : "text-slate-600"
                )}>{s.label}</span>
              </div>
            );
          })}
        </div>
      )}

      {/* Result View */}
      {phase === "done" && insight && (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-700">
          {/* Main Status Card */}
          <div className="p-6 bg-[#0a1214] border border-[#00e5c8]/20 rounded-2xl shadow-xl">
             <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] font-bold text-[#00e5c8]/60 uppercase tracking-[0.2em]">Clinical Snapshot</span>
                <span className={cn(
                  "px-2 py-0.5 rounded text-[10px] font-bold uppercase",
                  insight.overallStatus === 'HEALTHY' ? "bg-emerald-500 text-white" : "bg-amber-500 text-white"
                )}>{insight.overallStatus}</span>
             </div>
             <div className="text-sm font-bold text-white mb-3 leading-relaxed">{insight.summary}</div>
             <div className="space-y-2.5 pt-4 border-t border-[#00e5c8]/10">
                {insight.recommendations.map((rec: string, i: number) => (
                  <div key={i} className="flex gap-3 items-start text-xs text-slate-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#00e5c8] mt-1.5 shrink-0 shadow-[0_0_5px_#00e5c8]" />
                    {rec}
                  </div>
                ))}
             </div>
          </div>

          {/* Detailed Telemetry Metrics */}
          <div className="grid grid-cols-2 gap-4">
            {insight.hydration && (
              <div className="p-4 bg-[#0a1214] border border-sky-500/20 rounded-xl">
                <span className="text-[8px] font-bold text-sky-500/60 uppercase tracking-widest block mb-1">Hydration</span>
                <div className="text-sm font-bold text-white mb-1">{insight.hydration.status.toUpperCase()}</div>
                <div className="text-[10px] text-slate-500">Score: {(insight.hydration.score * 100).toFixed(0)}%</div>
              </div>
            )}
            {insight.digestion && (
              <div className="p-4 bg-[#0a1214] border border-emerald-500/20 rounded-xl">
                <span className="text-[8px] font-bold text-emerald-500/60 uppercase tracking-widest block mb-1">Digestion</span>
                <div className="text-sm font-bold text-white mb-1">{insight.digestion.status.toUpperCase()}</div>
                <div className="text-[10px] text-slate-500">Bile: {insight.digestion.bileAcidPct.toFixed(1)}%</div>
              </div>
            )}
          </div>

          {/* Nutritional Blueprint Card */}
          <div className="p-6 bg-[#0a1214] border border-amber-500/20 rounded-2xl shadow-xl space-y-5">
            <div className="flex items-center gap-2">
              <Apple className="text-amber-400 w-4 h-4" />
              <span className="text-[10px] font-bold text-amber-500/60 uppercase tracking-[0.2em]">Nutritional Blueprint</span>
            </div>
            
            <div className="text-xs text-slate-400 leading-relaxed italic">
              "{insight.dietarySummary}"
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
              <div className="h-40 w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Protein', value: insight.macroPercentages.protein },
                        { name: 'Fat', value: insight.macroPercentages.fat },
                        { name: 'Carbs', value: insight.macroPercentages.carbs },
                      ]}
                      cx="50%"
                      cy="50%"
                      innerRadius={35}
                      outerRadius={55}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      <Cell fill="#0088FE" />
                      <Cell fill="#FFBB28" />
                      <Cell fill="#00C49F" />
                    </Pie>
                    <RechartsTooltip 
                      contentStyle={{ background: '#000', border: 'none', borderRadius: '8px', fontSize: '10px', padding: '8px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-[8px] text-slate-500 uppercase font-bold">Macros</span>
                  <span className="text-xs text-white font-bold">100%</span>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  { l: "Protein", v: insight.macroPercentages.protein, c: "bg-[#0088FE]" },
                  { l: "Fat", v: insight.macroPercentages.fat, c: "bg-[#FFBB28]" },
                  { l: "Carbs", v: insight.macroPercentages.carbs, c: "bg-[#00C49F]" }
                ].map(m => (
                  <div key={m.l} className="space-y-1.5">
                    <div className="flex justify-between text-[9px] font-bold uppercase tracking-widest">
                      <span className="text-slate-500">{m.l}</span>
                      <span className="text-white">{m.v}%</span>
                    </div>
                    <div className="h-1 bg-slate-900 rounded-full overflow-hidden">
                      <div className={cn("h-full transition-all duration-1000", m.c)} style={{ width: `${m.v}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-amber-500/10">
              <div>
                 <span className="text-[8px] font-bold text-slate-500 uppercase block mb-1">Daily Target</span>
                 <span className="text-lg font-bold text-white">{insight.dailyCaloriesTarget} <small className="text-[10px] opacity-50">kcal</small></span>
              </div>
              <div>
                 <span className="text-[8px] font-bold text-slate-500 uppercase block mb-1">Restricted</span>
                 <div className="flex flex-wrap gap-1">
                    {insight.restrictedIngredients.length > 0 ? insight.restrictedIngredients.map((item: string) => (
                      <span key={item} className="text-[8px] px-1.5 py-0.5 bg-rose-500/10 text-rose-400 border border-rose-500/20 rounded">
                        {item}
                      </span>
                    )) : <span className="text-[8px] text-slate-600">None detected</span>}
                 </div>
              </div>
            </div>
          </div>

          <div className="p-5 bg-black border border-slate-800 rounded-xl space-y-5 shadow-2xl">
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-[#00e5c8] w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Scan Metadata</span>
            </div>
            <div className="space-y-2">
               <div className="flex justify-between text-[9px] font-mono">
                  <span className="text-slate-600 uppercase">Confidence</span>
                  <span className="text-[#00e5c8] font-bold">{(insight.confidence * 100).toFixed(0)}%</span>
               </div>
               <div className="flex justify-between text-[9px] font-mono">
                  <span className="text-slate-600 uppercase">Latency</span>
                  <span className="text-white">{insight.processingMs}ms</span>
               </div>
            </div>
          </div>
          
          <div className="pt-2">
            <Button asChild variant="ghost" className="w-full text-[#00e5c8] hover:text-white hover:bg-[#00e5c8]/10 text-[10px] font-bold uppercase tracking-widest">
               <Link href="/enhanced-report">
                 Access Full Technical Registry <ArrowRight size={14} className="ml-2" />
               </Link>
            </Button>
          </div>
        </div>
      )}

      {/* Error View */}
      {phase === 'error' && error && (
        <div className="p-5 bg-rose-500/5 border border-rose-500/20 rounded-xl space-y-2">
          <div className="text-[10px] font-bold text-rose-400 uppercase tracking-widest flex items-center gap-2">
            <Activity className="w-3 h-3" /> Pipeline Interrupted
          </div>
          <div className="text-xs text-rose-300 leading-relaxed font-mono opacity-80">{error}</div>
          <Button onClick={reset} variant="outline" className="w-full mt-2 border-rose-500/20 text-rose-400 hover:bg-rose-500/10 h-10 text-[10px] font-bold uppercase">
             Restart Hardware Sync
          </Button>
        </div>
      )}

      {/* Action Buttons */}
      <div className="pt-4">
        {phase === "idle" && (
          <Button onClick={() => scan()} className="w-full h-16 bg-[#00e5c8] hover:bg-[#00c9b0] text-black font-extrabold text-sm uppercase tracking-widest rounded-2xl shadow-[0_10px_30px_rgba(0,229,200,0.2)] transition-all transform hover:-translate-y-1 active:scale-95">
            <Zap className="mr-3 w-5 h-5 fill-black" /> Initiate NIR Protocol
          </Button>
        )}
        {["connecting","scanning","uploading","processing"].includes(phase) && (
          <Button disabled className="w-full h-16 bg-slate-900 border border-slate-800 text-slate-500 rounded-2xl cursor-not-allowed">
            <Loader2 className="mr-3 w-5 h-5 animate-spin" /> {PHASE_LABELS[phase]}
          </Button>
        )}
        {phase === "done" && (
          <Button onClick={reset} variant="outline" className="w-full h-16 border-slate-800 bg-transparent text-slate-400 hover:text-white hover:bg-white/5 rounded-2xl font-bold uppercase tracking-widest text-xs">
            Prepare New Sample
          </Button>
        )}
      </div>
    </div>
  );
}
