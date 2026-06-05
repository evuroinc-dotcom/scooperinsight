
'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowLeft, Check, Zap, Info, ShieldCheck, Download, Mail, ChevronRight, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

type ScanStep = 1 | 2 | 3 | 4;

const BrandingBlock = ({ className }: { className?: string }) => (
  <div className={cn("flex flex-col items-center", className)}>
    <div className="font-syne text-[13px] font-extrabold tracking-[0.12em] text-white">
      SCOOP<span className="text-[#00e5c8]">ER</span>LEASH
    </div>
    <div className="flex flex-col items-center relative h-[40px] w-full mt-3">
      <span className="text-[9px] uppercase tracking-[0.2em] text-[#f5a623] font-bold absolute top-0 whitespace-nowrap">
        Daily Wellness Index
      </span>
      <span className="text-[7px] uppercase tracking-[0.3em] text-[#39ff7e] font-mono absolute top-[25px] whitespace-nowrap">
        Design by Maximuseneca
      </span>
    </div>
  </div>
);

export default function CheckDataPage() {
  const [step, setStep] = useState<ScanStep>(1);
  const [scanProgress, setScanProgress] = useState(0);
  const [weight, setWeight] = useState(0);
  const [isPaywallOpen, setIsPaywallOpen] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // NIR Canvas Animation
  useEffect(() => {
    if (step === 2 && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let animationFrame: number;
      const bands = 18;
      const data = Array.from({ length: bands }, () => Math.random());

      const render = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = '#00e5c8';
        ctx.lineWidth = 2;
        ctx.beginPath();

        const stepX = canvas.width / (bands - 1);
        data.forEach((val, i) => {
          const x = i * stepX;
          const targetY = canvas.height - (val * canvas.height * 0.8) - 5;
          const currentY = canvas.height - (Math.random() * 5 + val * canvas.height * 0.7);
          
          if (i === 0) ctx.moveTo(x, currentY);
          else ctx.lineTo(x, currentY);
        });

        ctx.stroke();
        animationFrame = requestAnimationFrame(render);
      };

      render();
      return () => cancelAnimationFrame(animationFrame);
    }
  }, [step]);

  // Scan Progress Logic
  useEffect(() => {
    if (step === 2) {
      const interval = setInterval(() => {
        setScanProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 2;
        });
      }, 100);
      return () => clearInterval(interval);
    }
  }, [step]);

  // Weight Animation
  useEffect(() => {
    if (step === 3) {
      let start = 0;
      const target = 8.4;
      const interval = setInterval(() => {
        start += 0.2;
        if (start >= target) {
          setWeight(target);
          clearInterval(interval);
        } else {
          setWeight(parseFloat(start.toFixed(1)));
        }
      }, 50);
      return () => clearInterval(interval);
    }
  }, [step]);

  const goStep = (s: ScanStep) => setStep(s);

  return (
    <div className="min-h-screen bg-[#060b0d] text-[#d0e8e4] font-mono selection:bg-[#00e5c8]/30">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;700&family=Syne:wght@400;700;800&display=swap');
        
        :root {
          --teal: #00e5c8;
          --amber: #f5a623;
          --red: #ff4d6d;
          --green: #39ff7e;
        }

        .font-syne { font-family: 'Syne', sans-serif; }
        
        .animate-scan-line {
          animation: scanLine 1.8s linear infinite;
        }

        @keyframes scanLine {
          0% { top: 0; }
          100% { top: 100%; }
        }

        .radial-fill {
          stroke-dasharray: 408;
          stroke-dashoffset: ${408 - (scanProgress / 100) * 408};
          transition: stroke-dashoffset 0.6s ease;
        }
      `}</style>

      <nav className="w-full flex justify-between items-center px-6 py-4 border-b border-[#00e5c8]/10 sticky top-0 bg-[#060b0d]/80 backdrop-blur-md z-[100]">
        <div className="flex flex-col">
          <span className="font-syne text-[13px] font-extrabold tracking-widest">SCOOP<span className="text-[#00e5c8]">ER</span>LEASH</span>
          <span className="text-[9px] text-[#6a9090] mt-1 tracking-tighter uppercase font-bold">Session_2026·06·05</span>
        </div>
        <Link href="/" className="text-[#6a9090] hover:text-[#00e5c8] transition-colors">
          <ArrowLeft size={18} />
        </Link>
      </nav>

      <main className="max-w-[480px] mx-auto p-6 space-y-6">
        {/* STEPPER */}
        <div className="flex items-center justify-between w-full px-2">
          {[1, 2, 3, 4].map((s) => (
            <React.Fragment key={s}>
              <div 
                className={cn(
                  "flex flex-col items-center gap-2 cursor-pointer transition-all duration-500",
                  step === s ? "opacity-100 scale-110" : "opacity-40"
                )}
                onClick={() => goStep(s as ScanStep)}
              >
                <div className={cn(
                  "w-8 h-8 rounded-full border-2 flex items-center justify-center text-[10px] font-bold",
                  step > s ? "bg-[#00e5c8] border-[#00e5c8] text-[#060b0d]" : 
                  step === s ? "border-[#00e5c8] text-[#00e5c8] shadow-[0_0_15px_rgba(0,229,200,0.2)]" : 
                  "border-[#3a5560] text-[#3a5560]"
                )}>
                  {step > s ? <Check size={14} strokeWidth={3} /> : s}
                </div>
                <span className={cn(
                  "text-[8px] uppercase tracking-widest font-bold",
                  step === s ? "text-[#00e5c8]" : "text-[#3a5560]"
                )}>
                  {s === 1 ? 'Scoop' : s === 2 ? 'Scan' : s === 3 ? 'Weigh' : 'Results'}
                </span>
              </div>
              {s < 4 && (
                <div className={cn(
                  "flex-1 h-[1px] mx-2 mb-6",
                  step > s ? "bg-[#00e5c8]" : "bg-[#3a5560]"
                )} />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* PANEL 1: SCAN */}
        {step === 2 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-[#0c1519] border border-[#00e5c8]/10 rounded-2xl p-6 relative overflow-hidden shadow-2xl">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="text-[9px] uppercase tracking-[0.2em] text-[#6a9090] font-bold">NIR_PACKET V4 · ISAAC</div>
                  <div className="text-[11px] text-white mt-1 font-bold">German Shepherd · 4yr</div>
                </div>
                <div className="px-3 py-1 border border-[#00e5c8] rounded-full text-[9px] text-[#00e5c8] font-bold tracking-widest animate-pulse">
                  ● SCANNING
                </div>
              </div>

              <div className="flex flex-col items-center my-8">
                <div className="relative w-40 h-40">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 140 140">
                    <circle cx="70" cy="70" r="65" fill="none" stroke="#101d22" strokeWidth="8" />
                    <circle 
                      cx="70" cy="70" r="65" 
                      fill="none" 
                      stroke="#00e5c8" 
                      strokeWidth="8" 
                      strokeLinecap="round"
                      className="radial-fill"
                      style={{ filter: 'drop-shadow(0 0 6px rgba(0,229,200,0.4))' }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-syne text-4xl font-extrabold text-[#00e5c8]">{Math.floor(scanProgress)}</span>
                    <span className="text-[9px] text-[#6a9090] tracking-[0.2em] mt-1 font-bold">% COMPLETE</span>
                  </div>
                </div>
              </div>

              <div className="text-[8px] uppercase tracking-widest text-[#6a9090] mb-3 font-bold">18-BAND NIR ABSORBANCE PACKET</div>
              <div className="h-14 bg-[#101d22] rounded-lg relative overflow-hidden">
                <canvas ref={canvasRef} className="w-full h-full" width={400} height={56} />
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#00e5c8] to-transparent opacity-50 animate-scan-line" />
              </div>
              <div className="flex justify-between mt-3">
                <span className="text-[8px] text-[#3a5560] font-bold">DRIFT_ADJ: {scanProgress > 50 ? '-0.024' : '--'}</span>
                <span className="text-[8px] text-[#3a5560] font-bold">CAL_SYNC: {scanProgress > 80 ? 'OK' : '--'}</span>
              </div>
            </div>

            <div className="bg-[#0c1519] border border-[#00e5c8]/10 rounded-2xl p-5 space-y-3">
              {[
                { label: 'BLE SIGNAL', val: '-42 dBm', detail: '(Excellent)' },
                { label: 'TEMP SENSOR', val: '98.4°F', amber: true },
                { label: 'SAMPLE CHAMBER', val: 'SEALED ✓' },
                { label: 'SCAN MODE', val: 'FECAL · NIR_FULL' },
              ].map((row, i) => (
                <div key={i} className="flex justify-between text-[10px] font-bold">
                  <span className="text-[#6a9090] tracking-widest">{row.label}</span>
                  <span className={cn(row.amber ? "text-[#f5a623]" : "text-[#00e5c8]")}>
                    {row.val} <span className="text-[8px] opacity-60 ml-1">{row.detail}</span>
                  </span>
                </div>
              ))}
            </div>

            <Button 
              className="w-full h-14 bg-[#00e5c8] text-[#060b0d] font-bold tracking-[0.15em] text-[11px] rounded-xl shadow-[0_4px_24px_rgba(0,229,200,0.2)]"
              disabled={scanProgress < 100}
              onClick={() => goStep(3)}
            >
              {scanProgress < 100 ? 'PROCESSING PACKETS...' : 'VIEW WEIGHT ESTIMATE →'}
            </Button>
          </div>
        )}

        {/* PANEL 2: WEIGHT */}
        {step === 3 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-[#0c1519] border border-[#00e5c8]/10 rounded-2xl p-6 relative overflow-hidden shadow-2xl">
              <div className="flex justify-between items-start mb-4">
                <div className="text-[9px] uppercase tracking-[0.2em] text-[#6a9090] font-bold">SOLID WASTE COLLECTION</div>
                <div className="px-3 py-1 border border-[#39ff7e] rounded-full text-[9px] text-[#39ff7e] font-bold tracking-widest">
                  ● WEIGHED
                </div>
              </div>
              
              <div className="flex items-baseline gap-2 mb-1">
                <span className="font-syne text-5xl font-extrabold text-[#f5a623]">{weight.toFixed(1)}</span>
                <span className="text-xl text-[#f5a623]/60 font-light">oz</span>
              </div>
              <div className="text-[10px] text-[#6a9090] mb-8 font-bold">
                ≈ {Math.round(weight * 28.3)}g collected · Sample sealed
              </div>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex-1 h-[1px] bg-[#00e5c8]/10" />
                <span className="text-[8px] uppercase tracking-[0.3em] text-[#3a5560] font-bold whitespace-nowrap">Composition Estimate</span>
                <div className="flex-1 h-[1px] bg-[#00e5c8]/10" />
              </div>

              <div className="space-y-5">
                {[
                  { label: 'MOISTURE CONTENT', val: '72%', color: '#00e5c8', width: '72%' },
                  { label: 'SOLID MATTER', val: '22%', color: '#f5a623', width: '22%' },
                  { label: 'MICROBIOME DENSITY', val: 'HIGH', color: '#39ff7e', width: '85%' },
                ].map((seg, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between text-[10px] font-bold">
                      <span className="text-[#6a9090]">{seg.label}</span>
                      <span className="text-white">{seg.val}</span>
                    </div>
                    <div className="h-1.5 bg-[#101d22] rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all duration-1000" 
                        style={{ width: seg.width, backgroundColor: seg.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#0c1519] border border-[#00e5c8]/10 rounded-2xl p-5 space-y-3">
              <div className="flex justify-between text-[10px] font-bold">
                <span className="text-[#6a9090] tracking-widest uppercase">Collection Time</span>
                <span className="text-[#00e5c8]">06:04:38 AM</span>
              </div>
              <div className="flex justify-between text-[10px] font-bold">
                <span className="text-[#6a9090] tracking-widest uppercase">Ambient Temp</span>
                <span className="text-[#f5a623]">78°F · WARM</span>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1 h-14 bg-transparent border-[#00e5c8]/20 text-[#6a9090] font-bold hover:bg-[#00e5c8]/5" onClick={() => goStep(2)}>
                ← BACK
              </Button>
              <Button className="flex-[2] h-14 bg-[#00e5c8] text-[#060b0d] font-bold" onClick={() => goStep(4)}>
                VIEW RESULTS →
              </Button>
            </div>
          </div>
        )}

        {/* PANEL 3: RESULTS (Simplified for length) */}
        {step === 4 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
            <div className="bg-[#0c1519] border border-[#00e5c8]/10 rounded-2xl p-6 relative shadow-2xl">
              <div className="flex justify-between items-center mb-6">
                <span className="text-[9px] uppercase tracking-[0.2em] text-[#6a9090] font-bold">HYDRA™ · HYDRATION INDEX</span>
                <span className="text-[10px] font-bold text-[#39ff7e]">OPTIMAL</span>
              </div>

              <div className="flex justify-center mb-8">
                <svg className="w-[220px] h-[120px]" viewBox="0 0 220 120">
                  <path d="M 20 110 A 90 90 0 0 1 200 110" fill="none" stroke="#101d22" strokeWidth="14" strokeLinecap="round"/>
                  <path 
                    d="M 20 110 A 90 90 0 0 1 150 40" 
                    fill="none" 
                    stroke="url(#hydraGrad)" 
                    strokeWidth="14" 
                    strokeLinecap="round"
                    style={{ filter: 'drop-shadow(0 0 8px rgba(0,229,200,0.3))' }}
                  />
                  <defs>
                    <linearGradient id="hydraGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#ff6b35" />
                      <stop offset="33%" stopColor="#f5a623" />
                      <stop offset="66%" stopColor="#00e5c8" />
                      <stop offset="100%" stopColor="#39ff7e" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              <div className="flex justify-center items-baseline gap-2">
                <span className="font-syne text-5xl font-extrabold text-[#39ff7e]">74</span>
                <span className="text-xl text-[#6a9090]">%</span>
              </div>
              <p className="text-center text-[10px] text-[#6a9090] mt-4 font-bold tracking-wide italic">
                NIR spectral absorption indicates sustained cellular hydration.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'PROTEIN', val: '8.2g', sub: 'OPTIMAL', color: 'teal' },
                { label: 'METABOLIC', val: '84%', sub: 'ELEVATED', color: 'amber' },
              ].map((cell, i) => (
                <div key={i} className="bg-[#101d22] border border-[#00e5c8]/5 rounded-xl p-4">
                  <div className="text-[8px] text-[#6a9090] mb-2 font-bold tracking-widest">{cell.label}</div>
                  <div className={cn("font-syne text-2xl font-bold", cell.color === 'teal' ? 'text-[#00e5c8]' : 'text-[#f5a623]')}>
                    {cell.val}
                  </div>
                  <div className="text-[8px] text-[#3a5560] mt-1 font-bold">{cell.sub}</div>
                </div>
              ))}
            </div>

            <button 
              className="w-full bg-gradient-to-r from-[#0f2027] via-[#203a43] to-[#2c5364] border border-[#00e5c8]/30 rounded-2xl p-6 text-left group transition-all hover:border-[#00e5c8] shadow-xl"
              onClick={() => setIsPaywallOpen(true)}
            >
              <div className="flex justify-between items-center">
                <div className="space-y-1">
                  <div className="text-[8px] uppercase tracking-[0.2em] text-[#00e5c8] font-bold">Full Analytical Report</div>
                  <div className="text-sm font-bold text-white">Unlock Nutritional Breakdown</div>
                  <div className="text-[9px] text-[#6a9090] font-bold">Protein synthesis, Lipids, & GI health data.</div>
                </div>
                <div className="text-2xl text-[#00e5c8] group-hover:translate-x-1 transition-transform">→</div>
              </div>
            </button>

            <BrandingBlock className="mt-12 opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500" />
          </div>
        )}
      </main>

      {/* PAYWALL MODAL */}
      <div className={cn(
        "fixed inset-0 bg-[#060b0d]/95 backdrop-blur-xl z-[200] flex items-end justify-center transition-opacity duration-300",
        isPaywallOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      )}>
        <div className={cn(
          "bg-[#0c1519] w-full max-w-[480px] rounded-t-3xl border-t border-x border-[#00e5c8]/20 p-8 transform transition-transform duration-500",
          isPaywallOpen ? "translate-y-0" : "translate-y-full"
        )}>
          <div className="w-10 h-1 bg-[#3a5560] rounded-full mx-auto mb-8" />
          
          <button className="absolute top-6 right-6 text-[#3a5560] hover:text-white" onClick={() => setIsPaywallOpen(false)}>
            <X size={24} />
          </button>

          <h3 className="font-syne text-2xl font-extrabold text-white mb-2">Technical Insight Protocol</h3>
          <p className="text-[10px] text-[#6a9090] mb-8 leading-relaxed font-bold tracking-tight">
            Select an activation tier to decode the complete 18-band NIR dataset for this session.
          </p>

          <div className="space-y-3 mb-8">
            <div className="border-2 border-[#00e5c8] bg-[#00e5c8]/5 rounded-xl p-4 flex justify-between items-center cursor-pointer">
              <div className="space-y-1">
                <div className="text-[11px] font-bold text-white">Guardian · Session Unlock</div>
                <div className="text-[9px] text-[#6a9090] font-bold">Standard Analytical Report</div>
              </div>
              <div className="text-right">
                <div className="font-syne text-lg font-bold text-[#00e5c8]">$9</div>
                <div className="text-[8px] bg-[#00e5c8]/10 text-[#00e5c8] px-2 py-0.5 rounded uppercase tracking-widest font-bold">Fiat · Web2</div>
              </div>
            </div>

            <div className="border border-[#00e5c8]/10 bg-white/5 rounded-xl p-4 flex justify-between items-center cursor-pointer hover:border-[#00e5c8]/40 transition-colors">
              <div className="space-y-1">
                <div className="text-[11px] font-bold text-white">Elite · Archival Specs</div>
                <div className="text-[9px] text-[#6a9090] font-bold">Raw NIR Spectral Packet Export</div>
              </div>
              <div className="text-right">
                <div className="font-syne text-lg font-bold text-[#f5a623]">$29</div>
                <div className="text-[8px] bg-[#f5a623]/10 text-[#f5a623] px-2 py-0.5 rounded uppercase tracking-widest font-bold">SBT · Web3</div>
              </div>
            </div>
          </div>

          <Button className="w-full h-14 bg-[#00e5c8] text-[#060b0d] font-bold uppercase tracking-[0.15em] text-[11px] rounded-xl">
            Authorize & Unlock Report
          </Button>

          <BrandingBlock className="mt-10 opacity-30" />
        </div>
      </div>
      
      {/* SECURITY OVERLAY */}
      <div 
        className="fixed inset-0 pointer-events-none z-[300]" 
        onContextMenu={(e) => e.preventDefault()}
      />
    </div>
  );
}
