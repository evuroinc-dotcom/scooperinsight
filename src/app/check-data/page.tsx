'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowLeft, Check, X, ChevronRight, Zap, Info, ShieldCheck, Activity, Loader2, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { BrandingBlock } from '@/components/app/BrandingBlock';
import { processScanData } from '@/app/actions/scan-actions';

type ScanStep = 1 | 2 | 3 | 4;

export default function CheckDataPage() {
  const [step, setStep] = useState<ScanStep>(2);
  const [scanProgress, setScanProgress] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [petData, setPetData] = useState({ id: 'pet_123', name: 'ISAAC', breed: 'German Shepherd', ageYears: 4 });

  useEffect(() => {
    const saved = localStorage.getItem('si_pet');
    if (saved) {
      const p = JSON.parse(saved);
      setPetData({ 
        id: p.id,
        name: p.name.toUpperCase(), 
        breed: p.breed, 
        ageYears: p.ageYears || 3
      });
    }
  }, []);

  // NIR Canvas Animation
  useEffect(() => {
    if (step === 2 && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let animationFrame: number;
      const bands = 128;
      const baseAbsorbance = Array.from({ length: bands }, () => 0.1 + Math.random() * 0.8);

      const render = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = '#00e5c8';
        ctx.lineWidth = 1;
        ctx.beginPath();

        const stepX = canvas.width / (bands - 1);
        baseAbsorbance.forEach((val, i) => {
          const x = i * stepX;
          const jitter = (Math.random() - 0.5) * 4;
          const targetY = canvas.height - (val * canvas.height * 0.7) + jitter;
          if (i === 0) ctx.moveTo(x, targetY);
          else ctx.lineTo(x, targetY);
        });

        ctx.stroke();
        animationFrame = requestAnimationFrame(render);
      };

      render();
      return () => cancelAnimationFrame(animationFrame);
    }
  }, [step]);

  // Scan Progress
  useEffect(() => {
    if (step === 2) {
      const interval = setInterval(() => {
        setScanProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 1.5;
        });
      }, 40);
      return () => clearInterval(interval);
    }
  }, [step]);

  const runAnalysis = async () => {
    setIsAnalyzing(true);
    // Generate mock 128-band data for the AI engine
    const mockSpectral = Array.from({ length: 128 }, () => Math.random() * 2);
    
    const response = await processScanData({
      userId: 'user_123',
      petId: petData.id,
      petName: petData.name,
      breed: petData.breed,
      ageYears: petData.ageYears,
      tier: 'clinic',
      spectralMatrix: mockSpectral,
    });

    if (response.success) {
      setAnalysisResult(response.result);
      setStep(4);
    } else {
      console.error(response.error);
    }
    setIsAnalyzing(false);
  };

  const goStep = (s: ScanStep) => {
    if (s === 1) window.location.href = '/';
    else if (s === 4) runAnalysis();
    else setStep(s);
  };

  return (
    <div className="min-h-screen bg-[#060b0d] text-[#d0e8e4] font-mono selection:bg-[#00e5c8]/30 overflow-x-hidden pb-20">
      <style jsx global>{`
        .animate-scan-line { animation: scanLine 1.8s linear infinite; }
        @keyframes scanLine { 0% { top: 0; } 100% { top: 100%; } }
        .radial-fill {
          stroke-dasharray: 408;
          stroke-dashoffset: ${408 - (scanProgress / 100) * 408};
          transition: stroke-dashoffset 0.6s ease;
        }
        .shimmer-text {
          background: linear-gradient(90deg, #4a5270 0%, #c0c8e8 40%, #c0c8e8 60%, #4a5270 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmerSimple 1.8s linear infinite;
        }
        @keyframes shimmerSimple { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
      `}</style>

      {/* TOPBAR */}
      <nav className="w-full flex justify-between items-center px-6 py-4 border-b border-[#00e5c8]/12 sticky top-0 bg-[#060b0d]/90 backdrop-blur-md z-[100]">
        <div className="flex flex-col">
          <span className="font-syne text-[13px] font-extrabold tracking-widest uppercase">
            SCOOP<span className="text-[#00e5c8]">ER</span>LEASH
          </span>
          <span className="text-[9px] text-[#6a9090] mt-1 tracking-tighter uppercase font-bold flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00e5c8] shadow-[0_0_8px_#00e5c8] animate-pulse" />
            SESSION_PRO_SYNC
          </span>
        </div>
        <Link href="/" className="text-[#6a9090] hover:text-[#00e5c8] transition-colors">
          <ArrowLeft size={18} />
        </Link>
      </nav>

      <main className="max-w-[480px] mx-auto p-6 space-y-6">
        
        {/* STEPPER */}
        <div className="flex items-center justify-between w-full px-2 mb-2">
          {[1, 2, 4].map((s) => (
            <React.Fragment key={s}>
              <div className={cn("flex flex-col items-center gap-2", step === s ? "opacity-100" : "opacity-40")}>
                <div className={cn(
                  "w-8 h-8 rounded-full border-2 flex items-center justify-center text-[10px] font-bold transition-all",
                  step > s || (s === 4 && analysisResult) ? "bg-[#00e5c8] border-[#00e5c8] text-[#060b0d]" : 
                  step === s ? "border-[#00e5c8] text-[#00e5c8] shadow-[0_0_15px_rgba(0,229,200,0.2)] bg-[#00e5c8]/10" : 
                  "border-[#3a5560] text-[#3a5560]"
                )}>
                  {step > s || (s === 4 && analysisResult) ? <Check size={14} strokeWidth={3} /> : s === 4 ? 3 : s}
                </div>
                <span className="text-[8px] uppercase tracking-widest font-bold">
                  {s === 1 ? 'Scoop' : s === 2 ? 'NIR Scan' : 'AI Analysis'}
                </span>
              </div>
              {s < 4 && <div className={cn("flex-1 h-[1px] mx-2 mb-6", step > s ? "bg-[#00e5c8]" : "bg-[#3a5560]")} />}
            </React.Fragment>
          ))}
        </div>

        {/* PANEL: SCAN */}
        {step === 2 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-[#0c1519] border border-[#00e5c8]/12 rounded-2xl p-6 relative overflow-hidden shadow-2xl">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="text-[9px] uppercase tracking-[0.2em] text-[#6a9090] font-bold">SPECTRAL_INGEST V2 · {petData.name}</div>
                  <div className="text-[11px] text-white mt-1 font-bold">{petData.breed} · {petData.ageYears}YR</div>
                </div>
                <div className="px-3 py-1 border border-[#00e5c8] rounded-full text-[9px] text-[#00e5c8] font-bold tracking-widest animate-pulse uppercase">
                  ● Scanning
                </div>
              </div>

              <div className="flex flex-col items-center my-8">
                <div className="relative w-40 h-40">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 140 140">
                    <circle cx="70" cy="70" r="65" fill="none" stroke="#101d22" strokeWidth="8" />
                    <circle cx="70" cy="70" r="65" fill="none" stroke="#00e5c8" strokeWidth="8" strokeLinecap="round" className="radial-fill" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-syne text-4xl font-extrabold text-[#00e5c8]">{Math.floor(scanProgress)}</span>
                    <span className="text-[9px] text-[#6a9090] tracking-[0.2em] mt-1 font-bold uppercase">%</span>
                  </div>
                </div>
              </div>

              <div className="text-[8px] uppercase tracking-widest text-[#6a9090] mb-3 font-bold">128-BAND NIR ABSORBANCE PACKET</div>
              <div className="h-14 bg-[#101d22] rounded-lg relative overflow-hidden border border-[#00e5c8]/5">
                <canvas ref={canvasRef} className="w-full h-full" width={400} height={56} />
                <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-[#00e5c8] to-transparent opacity-60 animate-scan-line shadow-[0_0_8px_#00e5c8]" />
              </div>
            </div>

            <Button 
              className="w-full h-14 bg-[#00e5c8] text-[#060b0d] font-bold tracking-[0.15em] text-[11px] rounded-xl shadow-[0_4px_24px_rgba(0,229,200,0.2)] disabled:opacity-50"
              disabled={scanProgress < 100 || isAnalyzing}
              onClick={runAnalysis}
            >
              {isAnalyzing ? (
                <span className="flex items-center gap-2 uppercase">
                  <RefreshCw size={14} className="animate-spin" />
                  Processing Inference...
                </span>
              ) : scanProgress < 100 ? (
                <span className="shimmer-text uppercase">Ingesting Packets...</span>
              ) : 'Run AI Analysis →'}
            </Button>
          </div>
        )}

        {/* PANEL: RESULTS */}
        {step === 4 && analysisResult && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
            <div className="bg-[#0c1519] border border-[#00e5c8]/12 rounded-2xl p-6 relative shadow-2xl">
              <div className="flex justify-between items-center mb-6">
                <span className="text-[9px] uppercase tracking-[0.2em] text-[#6a9090] font-bold">Wellness Analysis</span>
                <div className="flex items-center gap-2">
                  <span className={cn(
                    "text-[10px] font-bold uppercase px-2 py-0.5 rounded border",
                    analysisResult.vetRecommended ? "text-rose-400 border-rose-400/20 bg-rose-400/10" : "text-[#39ff7e] border-[#39ff7e]/20 bg-[#39ff7e]/10"
                  )}>
                    {analysisResult.vetRecommended ? 'Flagged' : 'Optimal'}
                  </span>
                </div>
              </div>

              <div className="text-center mb-8">
                <div className="font-syne text-6xl font-extrabold text-white mb-2">{analysisResult.wellnessScore}</div>
                <div className="text-[10px] text-[#6a9090] uppercase tracking-widest font-bold">Consolidated Wellness Index</div>
              </div>

              <div className="space-y-6">
                <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                  <div className="text-[10px] text-[#00e5c8] font-bold uppercase mb-2">Primary Insight</div>
                  <p className="text-xs text-white/90 leading-relaxed font-bold">{analysisResult.headline}</p>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-bold">
                      <span className="text-[#6a9090] uppercase">Hydration Analysis</span>
                    </div>
                    <p className="text-[11px] text-white/60 leading-relaxed">{analysisResult.hydrationNarrative}</p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-bold">
                      <span className="text-[#6a9090] uppercase">Digestion Status</span>
                    </div>
                    <p className="text-[11px] text-white/60 leading-relaxed">{analysisResult.digestionNarrative}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/5">
                  <div className="text-[10px] text-amber-400 font-bold uppercase mb-3">Action Items</div>
                  <div className="space-y-2">
                    {analysisResult.actionItems.map((item: string, i: number) => (
                      <div key={i} className="flex gap-3 items-start">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1" />
                        <p className="text-[11px] text-white/80">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <Button asChild className="w-full h-14 bg-[#00e5c8] text-[#060b0d] font-bold uppercase tracking-widest rounded-xl shadow-xl">
              <Link href="/enhanced-report">Open Full Wellness Journal →</Link>
            </Button>
            
            <button onClick={() => setStep(2)} className="w-full text-center text-[10px] text-[#6a9090] font-bold uppercase tracking-widest hover:text-white transition-colors">
              Restart Session
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
