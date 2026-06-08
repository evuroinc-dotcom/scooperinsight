'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck, CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const LOGO_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9843037033-ce692.firebasestorage.app/o/Screenshot_20251002-162912.png?alt=media&token=e5c5b276-dca3-41df-9cb4-8a28bbd427e2";

const BrandingBlock = ({ className }: { className?: string }) => (
  <div className={cn("flex flex-col items-center", className)}>
    <div className="relative w-16 h-16">
      <Image src={LOGO_URL} alt="ScooperLeash Logo" fill className="object-cover rounded-md" />
    </div>
    <div className="flex flex-col items-center relative h-[60px] w-full">
      <span className="text-[10px] uppercase tracking-[0.2em] text-amber-500 font-bold absolute top-[12px] whitespace-nowrap">
        Daily Wellness Index
      </span>
      <span className="text-[8px] uppercase tracking-[0.3em] text-[#39FF14] font-mono absolute top-[40px] whitespace-nowrap">
        Design by Maximuseneca
      </span>
    </div>
  </div>
);

const FIAT_STEPS = [
  { id: "confirmed", title: "Order Confirmed", sub: "Plan selected and cart locked", time: "0:00" },
  { id: "auth", title: "Payment Authorized", sub: "Stripe processing card authorization", time: "0:02" },
  { id: "processing", title: "Subscription Activated", sub: "Account tier updated · access gates open", time: "0:04" },
  { id: "email", title: "Receipt Sent", sub: "PDF receipt dispatched to user registry", time: "0:06" },
  { id: "done", title: "You're In", sub: "ScooperInsight Clinic is now active", time: "0:08" },
];

const CRYPTO_STEPS = [
  { id: "confirmed", title: "Order Confirmed", sub: "Plan selected · USDC payment initiated", time: "0:00" },
  { id: "auth", title: "Payment Broadcast", sub: "USDC transfer submitted to Base mempool", time: "0:02", web3: true },
  { id: "chain", title: "On-Chain Confirmation", sub: "Waiting for Base block confirmation (~2s)", time: "0:05", web3: true },
  { id: "nft", title: "Access NFT Minting", sub: "ScooperAccessNFT being minted to your wallet", time: "0:08", web3: true },
  { id: "sync", title: "Account Synced", sub: "Dashboard unlocked · tier updated to Clinic", time: "0:10" },
  { id: "done", title: "You're In", sub: "ScooperInsight Clinic · on-chain credential ready", time: "0:12" },
];

const SCENARIOS: any = {
  fiat_success: { steps: FIAT_STEPS, method: "fiat", outcome: "success", label: "Stripe · Success" },
  fiat_fail: { steps: FIAT_STEPS, method: "fiat", outcome: "fail", label: "Stripe · Declined" },
  crypto_success: { steps: CRYPTO_STEPS, method: "crypto", outcome: "success", label: "USDC · Success" },
  crypto_fail: { steps: CRYPTO_STEPS, method: "crypto", outcome: "fail", label: "USDC · Failed" },
};

export default function CheckoutPage() {
  const [scenario, setScenario] = useState("fiat_success");
  const [activeStep, setActive] = useState(0);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const timerRef = useRef<any>(null);

  const sc = SCENARIOS[scenario];
  const steps = sc.steps;
  const isCrypto = sc.method === "crypto";
  const isFail = sc.outcome === "fail";
  const failAt = steps.length - 2;

  const start = () => {
    setActive(0);
    setRunning(true);
    setFinished(false);
  };

  const reset = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setActive(0);
    setRunning(false);
    setFinished(false);
  };

  useEffect(() => {
    reset();
  }, [scenario]);

  useEffect(() => {
    if (!running) return;
    if (isFail && activeStep === failAt) {
      timerRef.current = setTimeout(() => {
        setRunning(false);
        setFinished(true);
      }, 1800);
      return;
    }
    if (activeStep >= steps.length - 1) {
      setRunning(false);
      setFinished(true);
      return;
    }
    timerRef.current = setTimeout(() => setActive(s => s + 1), 1600);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [running, activeStep, isFail, failAt, steps.length]);

  const getStepState = (idx: number) => {
    if (isFail && finished && idx === failAt) return "error";
    if (isFail && finished && idx > failAt) return "wait";
    if (idx < activeStep) return "done";
    if (idx === activeStep) return running || (!finished && idx === 0) ? "active" : finished ? "done" : "wait";
    return "wait";
  };

  const overall = finished
    ? (isFail ? "error" : "success")
    : running ? "processing" : "idle";

  return (
    <div className="min-h-screen bg-[#f5f0e8] text-[#1a1a1a] font-sans selection:bg-[#1a4fd6]/10 pb-20">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
        
        .font-playfair { font-family: 'Playfair Display', serif; }
        .font-jetbrains { font-family: 'JetBrains Mono', monospace; }

        .step-ico.active { animation: pulse-ico 1.4s ease infinite; }
        @keyframes pulse-ico {
          0%, 100% { box-shadow: 0 0 0 0 rgba(26,79,214,0.35); }
          50% { box-shadow: 0 0 0 8px rgba(26,79,214,0); }
        }
      `}</style>

      {/* DEMO BAR */}
      <div className="bg-[#1a1a1a] p-3 flex flex-wrap items-center gap-2 justify-center sticky top-0 z-[100] shadow-xl">
        <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest mr-2">Simulate Path:</span>
        {Object.entries(SCENARIOS).map(([k, v]: [string, any]) => (
          <button 
            key={k} 
            onClick={() => setScenario(k)}
            className={cn(
              "px-3 py-1.5 rounded text-[11px] font-bold transition-all border",
              scenario === k 
                ? "bg-white/20 text-white border-white/40" 
                : "bg-white/5 text-white/60 border-white/10 hover:bg-white/10"
            )}
          >
            {v.label}
          </button>
        ))}
      </div>

      {/* TOP BAR */}
      <nav className="bg-white border-b border-[#e8e0d0] px-6 py-4 flex items-center justify-between shadow-sm">
        <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <div className="relative w-10 h-10">
            <Image src={LOGO_URL} alt="Logo" fill className="object-cover rounded-md" />
          </div>
          <div className="font-playfair text-xl font-bold text-[#1a4fd6] leading-tight">
            evuro <span className="text-[#1a1a1a] font-normal">scooper leash</span>
          </div>
        </Link>
        <div className="flex items-center gap-2 px-3 py-1 bg-[#2a7a4a]/5 border border-[#2a7a4a]/20 rounded-full text-[10px] font-bold text-[#2a7a4a] uppercase tracking-widest">
          <ShieldCheck size={12} /> Secure Checkout
        </div>
      </nav>

      <main className="max-w-lg mx-auto p-6 space-y-6">
        
        {/* SUMMARY CARD */}
        <div className="bg-white border border-[#e8e0d0] rounded-2xl overflow-hidden shadow-lg shadow-[#1a4fd6]/5">
          <div className="bg-[#1a4fd6] p-4 flex justify-between items-center text-white">
            <h2 className="font-playfair text-lg font-semibold">ScooperInsight™ Clinic</h2>
            <span className="text-[9px] font-bold uppercase tracking-widest bg-white/15 px-2 py-1 rounded">Monthly Tier</span>
          </div>
          <div className="p-5 space-y-3">
            {[
              { l: "Service Tier", v: "Clinic — $29 / month", c: "text-[#1a1a1a]" },
              { l: "Nutrient Analysis", v: "✓ Included", c: "text-[#2a7a4a]" },
              { l: "Vet PDF Export", v: "✓ Included", c: "text-[#2a7a4a]" },
              isCrypto ? { l: "On-chain Credential", v: "ScooperAccessNFT", c: "text-[#1a4fd6]" } : null,
              { l: "Network Fees", v: isCrypto ? "$0.00 (Sponsored)" : "N/A", c: "text-[#2a7a4a]" },
            ].filter(Boolean).map((row: any, i) => (
              <div key={i} className="flex justify-between text-sm border-b border-[#f5f0e8] pb-2 last:border-0 last:pb-0">
                <span className="text-[#555550]">{row.l}</span>
                <span className={cn("font-jetbrains font-medium", row.c)}>{row.v}</span>
              </div>
            ))}
          </div>
          <div className="bg-[#f5f0e8] p-5 flex justify-between items-center border-t border-[#e8e0d0]">
            <span className="text-[11px] font-bold text-[#999990] uppercase tracking-widest">Total Due Today</span>
            <span className="font-playfair text-3xl font-bold text-[#1a1a1a]">{isCrypto ? "29 USDC" : "$29.00"}</span>
          </div>
        </div>

        {/* METHOD CARD */}
        <div className="bg-white border border-[#e8e0d0] rounded-2xl p-5 shadow-sm">
          <div className="text-[9px] font-bold text-[#999990] uppercase tracking-[0.2em] mb-4">Selected Method</div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-8 rounded border border-[#e8e0d0] flex items-center justify-center text-xl bg-[#f5f0e8]">
              {isCrypto ? "🔵" : "💳"}
            </div>
            <div className="flex-1">
              <div className="text-sm font-bold text-[#1a1a1a]">{isCrypto ? "USDC on Base" : "Visa ending ····4242"}</div>
              <div className="text-[11px] text-[#999990] mt-0.5">{isCrypto ? "Embedded Vault · 0x3f5C…a8Bd" : "Expires 08 / 28"}</div>
            </div>
            {overall === 'idle' && (
              <button className="text-[11px] font-bold text-[#1a4fd6] hover:underline uppercase tracking-widest">Change</button>
            )}
          </div>
        </div>

        {/* PROCESSING CARD */}
        <div className="bg-white border border-[#e8e0d0] rounded-2xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-[#e8e0d0] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-xl">
                {overall === 'success' ? "✅" : overall === 'error' ? "❌" : "⏳"}
              </div>
              <h3 className="font-playfair font-semibold">
                {overall === 'idle' && "Ready for Activation"}
                {overall === 'processing' && "Activating Clinic Tier…"}
                {overall === 'success' && "Activation Complete"}
                {overall === 'error' && "Activation Interrupted"}
              </h3>
            </div>
            {running && (
              <div className="flex items-center gap-2 text-[10px] font-bold text-[#1a4fd6] uppercase tracking-widest animate-pulse">
                <Loader2 size={12} className="animate-spin" /> Live Protocol
              </div>
            )}
          </div>

          <div className="p-2">
            {steps.map((step, idx) => {
              const state = getStepState(idx);
              const isLast = idx === steps.length - 1;

              return (
                <div key={step.id} className="relative flex items-start gap-4 p-4">
                  {/* Vertical Connector */}
                  {!isLast && (
                    <div className={cn(
                      "absolute left-[30px] top-[46px] w-[2px] h-[calc(100%-20px)] z-0",
                      state === 'done' ? "bg-[#2a7a4a]" : state === 'active' ? "bg-gradient-to-b from-[#1a4fd6] to-[#e8e0d0]" : "bg-[#e8e0d0]"
                    )} />
                  )}

                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 relative z-10",
                    state === 'done' ? "bg-[#2a7a4a] text-white" : 
                    state === 'active' ? "bg-[#1a4fd6] text-white step-ico" : 
                    state === 'error' ? "bg-[#c0392b] text-white" : "bg-[#e8e0d0] text-[#999990]"
                  )}>
                    {state === 'done' ? "✓" : state === 'error' ? "✕" : idx + 1}
                  </div>

                  <div className="flex-1 space-y-1">
                    <div className={cn(
                      "text-sm font-bold",
                      state === 'active' ? "text-[#1a4fd6]" : state === 'done' ? "text-[#2a7a4a]" : state === 'error' ? "text-[#c0392b]" : "text-[#999990]"
                    )}>
                      {step.title}
                    </div>
                    <div className="text-[11px] text-[#555550] leading-relaxed">{step.sub}</div>
                    
                    {step.web3 && state === "active" && (
                      <div className="mt-3 p-3 bg-[#1a4fd6]/5 border border-[#1a4fd6]/10 rounded-xl space-y-1 animate-in fade-in zoom-in-95 duration-500">
                        <div className="flex justify-between text-[10px] font-mono">
                          <span className="text-[#999990]">Layer</span>
                          <span className="text-[#1a4fd6] font-bold">Base Mainnet</span>
                        </div>
                        <div className="flex justify-between text-[10px] font-mono">
                          <span className="text-[#999990]">Hash</span>
                          <span className="text-[#1a4fd6] truncate max-w-[120px]">0x7c4b...9f20</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="text-right shrink-0 min-w-[60px]">
                    <div className="text-[10px] font-mono text-[#999990]">{step.time}</div>
                    <div className={cn(
                      "inline-block mt-1 px-1.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-widest border",
                      state === 'done' ? "bg-[#2a7a4a]/10 text-[#2a7a4a] border-[#2a7a4a]/20" :
                      state === 'active' ? "bg-[#1a4fd6]/10 text-[#1a4fd6] border-[#1a4fd6]/20" :
                      state === 'error' ? "bg-[#c0392b]/10 text-[#c0392b] border-[#c0392b]/20" : "bg-[#e8e0d0] text-[#999990] border-transparent"
                    )}>
                      {state}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {overall === 'error' && (
          <div className="p-4 bg-[#c0392b]/5 border border-[#c0392b]/20 rounded-2xl animate-in slide-in-from-top-4 duration-500">
            <div className="text-[11px] font-bold text-[#c0392b] uppercase tracking-widest mb-1 flex items-center gap-2">
              <XCircle size={14} /> Protocol Interrupted
            </div>
            <p className="text-xs text-[#555550] leading-relaxed">
              The external payment gateway returned an invalid checksum or declined authorization. Please verify your method or try an alternative tier.
            </p>
          </div>
        )}

        <div className="space-y-3 pt-4">
          {overall === 'idle' ? (
            <Button onClick={start} className="w-full h-14 text-base font-bold bg-[#1a1a1a] hover:bg-black rounded-2xl shadow-xl shadow-black/10">
              Confirm & Activate Tier
            </Button>
          ) : overall === 'success' ? (
            <Button asChild className="w-full h-14 text-base font-bold bg-[#2a7a4a] hover:bg-[#21623b] rounded-2xl shadow-xl shadow-[#2a7a4a]/20">
              <Link href="/">Enter Clinic Dashboard</Link>
            </Button>
          ) : overall === 'error' ? (
            <div className="flex gap-3">
              <Button variant="outline" onClick={reset} className="flex-1 h-12 border-[#e8e0d0] rounded-xl font-bold">
                Retry Process
              </Button>
              <Button asChild variant="ghost" className="flex-1 h-12 text-[#1a4fd6] font-bold">
                <Link href="/plans">Support Desk</Link>
              </Button>
            </div>
          ) : (
            <Button disabled className="w-full h-14 bg-[#999990] rounded-2xl opacity-60">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Verifying Registry...
            </Button>
          )}
          
          <Button asChild variant="ghost" className="w-full text-[11px] font-bold text-[#999990] hover:text-[#1a1a1a] uppercase tracking-widest">
            <Link href="/"><ArrowLeft className="mr-2 h-3 w-3" /> Return to Session</Link>
          </Button>
        </div>

        <BrandingBlock className="pt-20 opacity-40 grayscale hover:grayscale-0 transition-all duration-700" />
      </main>
    </div>
  );
}
