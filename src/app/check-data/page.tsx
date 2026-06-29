'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowLeft, Check, X, ChevronRight, Zap, Info, ShieldCheck, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { BrandingBlock } from '@/components/app/BrandingBlock';

type ScanStep = 1 | 2 | 3 | 4;

export default function CheckDataPage() {
  const [step, setStep] = useState<ScanStep>(2); // Start at Scan per sequence bar logic
  const [scanProgress, setScanProgress] = useState(0);
  const [weight, setWeight] = useState(0);
  const [isPaywallOpen, setIsPaywallOpen] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [petData, setPetData] = useState({ name: 'ISAAC', breed: 'German Shepherd', age: '4yr' });

  // Sync pet data from registry
  useEffect(() => {
    const saved = localStorage.getItem('si_pet');
    if (saved) {
      const p = JSON.parse(saved);
      setPetData({ 
        name: p.name.toUpperCase(), 
        breed: p.breed, 
        age: p.ageYears ? `${p.ageYears}yr` : 'Adult' 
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
      const bands = 18;
      const data = Array.from({ length: bands }, () => 0.2 + Math.random() * 0.6);

      const render = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = '#00e5c8';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.beginPath();

        const stepX = canvas.width / (bands - 1);
        data.forEach((val, i) => {
          const x = i * stepX;
          const jitter = Math.random() * 4;
          const targetY = canvas.height - (val * canvas.height * 0.7) - jitter;
          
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

  // Scan Progress Logic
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
      }, 50);
      return () => clearInterval(interval);
    }
  }, [step]);

  // Weight Animation
  useEffect(() => {
    if (step === 3) {
      let start = 0;
      const target = 8.4;
      const interval = setInterval(() => {
        start += 0.22;
        if (start >= target) {
          setWeight(target);
          clearInterval(interval);
        } else {
          setWeight(parseFloat(start.toFixed(1)));
        }
      }, 40);
      return () => clearInterval(interval);
    }
  }, [step]);

  const goStep = (s: ScanStep) => {
    if (s === 1) window.location.href = '/';
    else setStep(s);
  };

  return (
    <div className="min-h-screen bg-[#060b0d] text-[#d0e8e4] font-mono selection:bg-[#00e5c8]/30 overflow-x-hidden pb-20">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;700&family=Syne:wght@400;700;800&display=swap');
        
        :root {
          --bg: #060b0d;
          --surface: #0c1519;
          --surface2: #101d22;
          --teal: #00e5c8;
          --teal-glow: rgba(0, 229, 200, 0.15);
          --amber: #f5a623;
          --green: #39ff7e;
          --muted: #3a5560;
          --border: rgba(0, 229, 200, 0.12);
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

        .shimmer-text {
          background: linear-gradient(90deg, #4a5270 0%, #c0c8e8 40%, #c0c8e8 60%, #4a5270 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmerSimple 1.8s linear infinite;
        }

        @keyframes shimmerSimple {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
      `}</style>

      {/* TOPBAR */}
      <nav className="w-full flex justify-between items-center px-6 py-4 border-b border-[#00e5c8]/12 sticky top-0 bg-[#060b0d]/90 backdrop-blur-md z-[100]">
        <div className="flex flex-col">
          <span className="font-syne text-[13px] font-extrabold tracking-widest uppercase">
            SCOOP<span className="text-[#00e5c8]">ER</span>LEASH
          </span>
          <span className="text-[9px] text-[#6a9090] mt-1 tracking-tighter uppercase font-bold flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00e5c8] shadow-[0_0_8px_#00e5c8] animate-pulse" />
            SESSION_2026·06·05
          </span>
        </div>
        <Link href="/" className="text-[#6a9090] hover:text-[#00e5c8] transition-colors">
          <ArrowLeft size={18} />
        </Link>
      </nav>

      <main className="max-w-[480px] mx-auto p-6 space-y-6">
        
        {/* STEPPER */}
        <div className="flex items-center justify-between w-full px-2 mb-2">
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
                  "w-8 h-8 rounded-full border-2 flex items-center justify-center text-[10px] font-bold transition-all",
                  step > s ? "bg-[#00e5c8] border-[#00e5c8] text-[#060b0d]" : 
                  step === s ? "border-[#00e5c8] text-[#00e5c8] shadow-[0_0_15px_rgba(0,229,200,0.2)] bg-[#00e5c8]/10" : 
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
            <div className="bg-[#0c1519] border border-[#00e5c8]/12 rounded-2xl p-6 relative overflow-hidden shadow-2xl">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="text-[9px] uppercase tracking-[0.2em] text-[#6a9090] font-bold">NIR_PACKET V4 · {petData.name}</div>
                  <div className="text-[11px] text-white mt-1 font-bold">{petData.breed} · {petData.age}</div>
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
                      style={{ filter: 'drop-shadow(0 0 8px rgba(0,229,200,0.4))' }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-syne text-4xl font-extrabold text-[#00e5c8]">{Math.floor(scanProgress)}</span>
                    <span className="text-[9px] text-[#6a9090] tracking-[0.2em] mt-1 font-bold uppercase">% Complete</span>
                  </div>
                </div>
              </div>

              <div className="text-[8px] uppercase tracking-widest text-[#6a9090] mb-3 font-bold">18-BAND NIR ABSORBANCE PACKET</div>
              <div className="h-14 bg-[#101d22] rounded-lg relative overflow-hidden border border-[#00e5c8]/5">
                <canvas ref={canvasRef} className="w-full h-full" width={400} height={56} />
                <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-[#00e5c8] to-transparent opacity-60 animate-scan-line shadow-[0_0_8px_#00e5c8]" />
              </div>
              <div className="flex justify-between mt-3 px-1">
                <span className="text-[8px] text-[#3a5560] font-bold">DRIFT_ADJ: {scanProgress > 50 ? '-0.024A' : '—'}</span>
                <span className="text-[8px] text-[#3a5560] font-bold">CAL_SYNC: {scanProgress > 80 ? 'STABLE OK' : '—'}</span>
              </div>
            </div>

            <div className="bg-[#0c1519] border border-[#00e5c8]/12 rounded-2xl p-5 space-y-3">
              {[
                { label: 'BLE SIGNAL', val: '-42 dBm', detail: '(Excellent)', color: 'teal' },
                { label: 'TEMP SENSOR', val: '98.4°F', detail: '(Optimal)', color: 'amber' },
                { label: 'SAMPLE CHAMBER', val: 'SEALED ✓', detail: '', color: 'teal' },
                { label: 'SCAN MODE', val: 'FECAL · NIR_FULL', detail: '', color: 'teal' },
              ].map((row, i) => (
                <div key={i} className="flex justify-between text-[10px] font-bold">
                  <span className="text-[#6a9090] tracking-widest uppercase">{row.label}</span>
                  <span className={cn(row.color === 'amber' ? "text-[#f5a623]" : "text-[#00e5c8]")}>
                    {row.val} <span className="text-[8px] opacity-50 ml-1 font-normal">{row.detail}</span>
                  </span>
                </div>
              ))}
            </div>

            <div className="cta-row flex gap-3">
              <Button variant="outline" className="bg-transparent border-[#3a5560] text-[#6a9090] hover:text-[#00e5c8] hover:border-[#00e5c8]/30 px-6 h-14 rounded-xl font-bold uppercase tracking-widest">
                Cancel
              </Button>
              <Button 
                className="flex-1 h-14 bg-[#00e5c8] text-[#060b0d] font-bold tracking-[0.15em] text-[11px] rounded-xl shadow-[0_4px_24px_rgba(0,229,200,0.2)] disabled:opacity-50"
                disabled={scanProgress < 100}
                onClick={() => goStep(3)}
              >
                {scanProgress < 100 ? (
                  <span className="shimmer-text">Processing Packets...</span>
                ) : 'View Weight Estimate →'}
              </Button>
            </div>
          </div>
        )}

        {/* PANEL 2: WEIGHT */}
        {step === 3 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-[#0c1519] border border-[#00e5c8]/12 rounded-2xl p-6 relative overflow-hidden shadow-2xl">
              <div className="flex justify-between items-start mb-6">
                <div className="text-[9px] uppercase tracking-[0.2em] text-[#6a9090] font-bold">Solid Waste Collection</div>
                <div className="px-3 py-1 border border-[#39ff7e] rounded-full text-[9px] text-[#39ff7e] font-bold tracking-widest uppercase">
                  ● Weighed
                </div>
              </div>
              
              <div className="flex items-baseline gap-2 mb-1">
                <span className="font-syne text-5xl font-extrabold text-[#f5a623]">{weight.toFixed(1)}</span>
                <span className="text-xl text-[#f5a623]/60 font-light font-syne">oz</span>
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
                      <span className="text-[#6a9090] uppercase tracking-wider">{seg.label}</span>
                      <span className="text-white font-syne">{seg.val}</span>
                    </div>
                    <div className="h-1.5 bg-[#101d22] rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all duration-1000 ease-out" 
                        style={{ width: seg.width, backgroundColor: seg.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#0c1519] border border-[#00e5c8]/12 rounded-2xl p-5 space-y-3">
              {[
                { k: 'Collection Time', v: '06:04:38 AM', c: 'teal' },
                { k: 'Walk Distance', v: '2.4 KM', c: 'teal' },
                { k: 'Ambient Temp', v: '78°F · WARM', c: 'amber' },
              ].map((row, i) => (
                <div key={i} className="flex justify-between text-[10px] font-bold">
                  <span className="text-[#6a9090] tracking-widest uppercase">{row.k}</span>
                  <span className={row.c === 'amber' ? "text-[#f5a623]" : "text-[#00e5c8]"}>{row.v}</span>
                </div>
              ))}
            </div>

            <div className="cta-row flex gap-3">
              <Button variant="outline" className="bg-transparent border-[#3a5560] text-[#6a9090] hover:text-[#00e5c8] hover:border-[#00e5c8]/30 px-6 h-14 rounded-xl font-bold uppercase tracking-widest" onClick={() => goStep(2)}>
                ← Back
              </Button>
              <Button className="flex-1 h-14 bg-[#00e5c8] text-[#060b0d] font-bold uppercase tracking-widest" onClick={() => goStep(4)}>
                View Results →
              </Button>
            </div>
          </div>
        )}

        {/* PANEL 3: RESULTS */}
        {step === 4 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
            {/* HYDRA CARD */}
            <div className="bg-[#0c1519] border border-[#00e5c8]/12 rounded-2xl p-6 relative shadow-2xl">
              <div className="flex justify-between items-center mb-6">
                <span className="text-[9px] uppercase tracking-[0.2em] text-[#6a9090] font-bold">HYDRA™ · HYDRATION INDEX</span>
                <span className="text-[10px] font-bold text-[#39ff7e] uppercase tracking-wider">Optimal</span>
              </div>

              <div className="flex justify-center mb-4">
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

              <div className="flex justify-center items-baseline gap-2 mb-2">
                <span className="font-syne text-5xl font-extrabold text-[#39ff7e]">74</span>
                <span className="text-xl text-[#6a9090] font-syne">%</span>
              </div>
              
              <div className="flex gap-1 justify-center mb-4">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className={cn("h-1 flex-1 rounded-full", i < 9 ? "bg-[#39ff7e]" : "bg-[#101d22]")} />
                ))}
              </div>

              <div className="flex justify-between text-[8px] text-[#3a5560] font-bold uppercase tracking-widest px-2">
                <span>Critical</span>
                <span>Marginal</span>
                <span>Nominal</span>
              </div>
            </div>

            {/* BIO CELLS */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'PROTEIN', val: '8.2g', sub: 'OPTIMAL', color: 'teal', icon: '●' },
                { label: 'METABOLIC', val: '84%', sub: 'ELEVATED', color: 'amber', icon: '◐' },
              ].map((cell, i) => (
                <div key={i} className="bg-[#101d22] border border-[#00e5c8]/8 rounded-xl p-4 transition-all hover:border-[#00e5c8]/20">
                  <div className="text-[8px] text-[#6a9090] mb-2 font-bold tracking-widest uppercase">{cell.label}</div>
                  <div className={cn("font-syne text-2xl font-bold", cell.color === 'teal' ? 'text-[#00e5c8]' : 'text-[#f5a623]')}>
                    {cell.val}
                  </div>
                  <div className="text-[8px] text-[#3a5560] mt-1 font-bold flex items-center gap-1.5 uppercase">
                    <span className={cell.color === 'teal' ? 'text-[#00e5c8]' : 'text-[#f5a623]'}>{cell.icon}</span>
                    {cell.sub}
                  </div>
                </div>
              ))}
            </div>

            {/* PAYWALL TRIGGER */}
            <button 
              className="w-full bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] border border-[#00e5c8]/30 rounded-2xl p-6 text-left group transition-all hover:border-[#00e5c8] shadow-xl relative overflow-hidden"
              onClick={() => setIsPaywallOpen(true)}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#00e5c8]/5 rounded-full blur-3xl pointer-events-none" />
              <div className="flex justify-between items-center relative z-10">
                <div className="space-y-1">
                  <div className="text-[8px] uppercase tracking-[0.25em] text-[#00e5c8] font-bold">Session Activation Required</div>
                  <div className="text-sm font-bold text-white font-syne uppercase tracking-wide">Unlock Analytical Report</div>
                  <div className="text-[9px] text-[#6a9090] font-bold">Protein synthesis, Lipids, & GI health data.</div>
                </div>
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#00e5c8] group-hover:translate-x-1 transition-transform">
                  <ChevronRight size={20} />
                </div>
              </div>
            </button>

            {/* SYSTEM INSIGHT */}
            <div className="p-4 bg-[#ff4d6d]/5 border border-[#ff4d6d]/20 rounded-xl">
               <div className="text-[8px] font-bold uppercase tracking-[0.2em] text-[#ff4d6d] mb-1.5">NIR Indicator Alert</div>
               <p className="text-[10px] text-[#d0e8e4]/80 leading-relaxed font-bold">
                 Detected elevation in metabolic markers (+12% vs baseline). Consider reviewing activity levels in high heat conditions.
               </p>
            </div>

            <BrandingBlock className="mt-12 opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700" />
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
          
          <button className="absolute top-6 right-6 text-[#3a5560] hover:text-white transition-colors" onClick={() => setIsPaywallOpen(false)}>
            <X size={24} />
          </button>

          <h3 className="font-syne text-2xl font-extrabold text-white mb-2 uppercase tracking-tight">Technical Insight Protocol</h3>
          <p className="text-[10px] text-[#6a9090] mb-8 leading-relaxed font-bold tracking-tight">
            Select an activation tier to decode the complete 18-band NIR dataset for this session.
          </p>

          <div className="space-y-3 mb-8">
            <Link href="/checkout?scenario=fiat_success" className="block border-2 border-[#00e5c8] bg-[#00e5c8]/5 rounded-xl p-4 flex justify-between items-center cursor-pointer transition-all hover:bg-[#00e5c8]/10 group">
              <div className="space-y-1">
                <div className="text-[11px] font-bold text-white uppercase tracking-wide">Guardian · Session Unlock</div>
                <div className="text-[9px] text-[#6a9090] font-bold">Standard Analytical Report</div>
              </div>
              <div className="text-right">
                <div className="font-syne text-xl font-bold text-[#00e5c8]">$9</div>
                <div className="text-[8px] bg-[#00e5c8]/10 text-[#00e5c8] px-2 py-0.5 rounded uppercase tracking-widest font-bold border border-[#00e5c8]/20">Fiat · Web2</div>
              </div>
            </Link>

            <Link href="/checkout?scenario=crypto_success" className="block border border-[#00e5c8]/15 bg-white/5 rounded-xl p-4 flex justify-between items-center cursor-pointer hover:border-[#00e5c8]/50 transition-all hover:bg-white/10">
              <div className="space-y-1">
                <div className="text-[11px] font-bold text-white uppercase tracking-wide">Elite · Archival Specs</div>
                <div className="text-[9px] text-[#6a9090] font-bold">Raw NIR Spectral Packet Export</div>
              </div>
              <div className="text-right">
                <div className="font-syne text-xl font-bold text-[#f5a623]">$29</div>
                <div className="text-[8px] bg-[#f5a623]/10 text-[#f5a623] px-2 py-0.5 rounded uppercase tracking-widest font-bold border border-[#f5a623]/20">SBT · Web3</div>
              </div>
            </Link>
          </div>

          <div className="space-y-4 mb-10">
             <div className="text-[10px] font-bold uppercase tracking-widest text-white/40">Included in Elite Activation:</div>
             <div className="grid grid-cols-1 gap-2">
                {[
                  { l: 'Full 18-Band Spectral Packet (CSV)', c: 'teal' },
                  { l: 'Protein Synthesis Baseline Sync', c: 'amber' },
                  { l: 'Gastrointestinal Markers (V4)', c: 'green' },
                  { l: 'Permanent Health Registry Anchor', c: 'purple' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-[9px] font-bold text-[#6a9090]">
                    <div className={cn("w-1.5 h-1.5 rounded-full shadow-sm", 
                      item.c === 'teal' ? 'bg-[#00e5c8]' : 
                      item.c === 'amber' ? 'bg-[#f5a623]' : 
                      item.c === 'purple' ? 'bg-[#b06dff]' : 'bg-[#39ff7e]'
                    )} />
                    {item.l}
                  </div>
                ))}
             </div>
          </div>

          <Button asChild className="w-full h-14 bg-[#00e5c8] text-[#060b0d] font-bold uppercase tracking-[0.15em] text-[11px] rounded-xl hover:bg-[#00e5c8]/90 shadow-xl">
            <Link href="/checkout?scenario=fiat_success">Authorize & Unlock Full Report</Link>
          </Button>

          <BrandingBlock className="mt-12 opacity-20" />
        </div>
      </div>
    </div>
  );
}
