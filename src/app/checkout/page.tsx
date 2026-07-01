'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck, XCircle, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { BrandingBlock } from '@/components/app/BrandingBlock';
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";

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

const PAYPAL_STEPS = [
  { id: "confirmed", title: "Gateway Active", sub: "PayPal Checkout instance initialized", time: "0:00" },
  { id: "auth", title: "Buyer Approval", sub: "Waiting for PayPal authentication", time: "0:02" },
  { id: "capture", title: "Payment Captured", sub: "Secure settlement on PayPal registry", time: "0:05" },
  { id: "sync", title: "Account Active", sub: "Clinic Tier authorized by PayPal signal", time: "0:08" },
  { id: "done", title: "You're In", sub: "Clinic Dashboard is now unlocked", time: "0:10" },
];

const SCENARIOS: any = {
  paypal_live: { steps: PAYPAL_STEPS, method: "paypal", outcome: "live", label: "PayPal · Live Gateway" },
  fiat_success: { steps: FIAT_STEPS, method: "fiat", outcome: "success", label: "Stripe · Simulation" },
  crypto_success: { steps: CRYPTO_STEPS, method: "crypto", outcome: "success", label: "USDC · Simulation" },
};

export default function CheckoutPage() {
  const [scenario, setScenario] = useState("paypal_live");
  const [activeStep, setActive] = useState(0);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const [paypalError, setPaypalError] = useState<string | null>(null);
  const timerRef = useRef<any>(null);

  const sc = SCENARIOS[scenario];
  const steps = sc.steps;
  const isCrypto = sc.method === "crypto";
  const isPayPal = sc.method === "paypal";
  const isFail = sc.outcome === "fail";
  const failAt = steps.length - 2;

  const reset = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setActive(0);
    setRunning(false);
    setFinished(false);
    setPaypalError(null);
  };

  useEffect(() => {
    reset();
  }, [scenario]);

  useEffect(() => {
    if (!running || isPayPal) return; 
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
  }, [running, activeStep, isFail, failAt, steps.length, isPayPal]);

  const getStepState = (idx: number) => {
    if (isFail && finished && idx === failAt) return "error";
    if (isFail && finished && idx > failAt) return "wait";
    if (idx < activeStep) return "done";
    if (idx === activeStep) return (running || (isPayPal && activeStep > 0)) && !finished ? "active" : finished ? "done" : "wait";
    return "wait";
  };

  const overall = finished
    ? (isFail || paypalError ? "error" : "success")
    : (running || (isPayPal && activeStep > 0)) ? "processing" : "idle";

  // Authoritative PayPal Handlers
  const createOrder = async () => {
    try {
      setRunning(true);
      setFinished(false);
      setPaypalError(null);
      setActive(0); 
      
      const response = await fetch("/api/paypal/orders", { 
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({})
      });
      const orderData = await response.json();
      
      if (orderData.id) {
        setActive(1); // Approval stage
        return orderData.id;
      } else {
        const errorDetail = orderData?.details?.[0];
        const errorMessage = errorDetail
          ? `${errorDetail.issue}: ${errorDetail.description}`
          : "Could not initialize order.";
        throw new Error(errorMessage);
      }
    } catch (err: any) {
      setPaypalError(err.message);
      setFinished(true);
      setRunning(false);
      throw err;
    }
  };

  const onApprove = async (data: any, actions: any) => {
    try {
      setActive(2); // Capture stage
      const response = await fetch(`/api/paypal/orders/${data.orderID}/capture`, {
        method: "POST",
        headers: { "Content-Type": "application/json" }
      });
      const orderData = await response.json();
      
      const errorDetail = orderData?.details?.[0];
      if (errorDetail?.issue === "INSTRUMENT_DECLINED") {
        return actions.restart();
      } else if (errorDetail) {
        throw new Error(errorDetail.description);
      } else if (!orderData.purchase_units) {
        throw new Error("Payment capture failed.");
      }

      setActive(3); // Sync
      await new Promise(r => setTimeout(r, 1200));
      setActive(4); // Final
      setFinished(true);
      setRunning(false);
    } catch (err: any) {
      setPaypalError(err.message);
      setFinished(true);
      setRunning(false);
    }
  };

  return (
    <PayPalScriptProvider options={{ 
      clientId: "AQ9wBzuzodTcNID_aMhG2Ztib0Xfu5WjpiwoW90bScZqAZ2xk0WewO5Hu72ZaHfk0wgfLttVZF6YvHWF",
      currency: "USD",
      intent: "capture",
      "enable-funding": "paylater"
    }}>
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

        {/* ORCHESTRATION MODE TOGGLE */}
        <div className="bg-[#1a1a1a] p-3 flex flex-wrap items-center gap-2 justify-center sticky top-0 z-[40] shadow-xl">
          <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest mr-2">Scenario:</span>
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

        <main className="max-w-lg mx-auto p-6 space-y-6 pt-12">
          
          <div className="flex items-center justify-between mb-8">
            <Link href="/" className="text-[#999990] hover:text-[#1a1a1a] transition-colors flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
               <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-2 px-3 py-1 bg-[#2a7a4a]/5 border border-[#2a7a4a]/20 rounded-full text-[10px] font-bold text-[#2a7a4a] uppercase tracking-widest">
              <ShieldCheck size={12} /> Secure Gateway
            </div>
          </div>

          <h1 className="font-playfair text-3xl font-bold text-[#1a4fd6] text-center mb-8">Session Activation</h1>

          {/* SUMMARY CARD */}
          <div className="bg-white border border-[#e8e0d0] rounded-2xl overflow-hidden shadow-lg shadow-[#1a4fd6]/5">
            <div className="bg-[#1a4fd6] p-4 flex justify-between items-center text-white">
              <h2 className="font-playfair text-lg font-semibold">ScooperInsight™ Clinic</h2>
              <span className="text-[9px] font-bold uppercase tracking-widest bg-white/15 px-2 py-1 rounded">Monthly Tier</span>
            </div>
            <div className="p-5 space-y-3">
              {[
                { l: "Service Tier", v: "Clinic Activation", c: "text-[#1a1a1a]" },
                { l: "NIR Calibration", v: "✓ Authorized", c: "text-[#2a7a4a]" },
                { l: "Vet PDF Export", v: "✓ Authorized", c: "text-[#2a7a4a]" },
                isCrypto ? { l: "On-chain Credential", v: "ScooperAccessNFT", c: "text-[#1a4fd6]" } : null,
                { l: "Gateway", v: isPayPal ? "PayPal SDK V4" : isCrypto ? "USDC on Base" : "Card Settlement", c: "text-[#1a1a1a]" },
              ].filter(Boolean).map((row: any, i) => (
                <div key={i} className="flex justify-between text-sm border-b border-[#f5f0e8] pb-2 last:border-0 last:pb-0">
                  <span className="text-[#555550]">{row.l}</span>
                  <span className={cn("font-jetbrains font-medium", row.c)}>{row.v}</span>
                </div>
              ))}
            </div>
            <div className="bg-[#f5f0e8] p-5 flex justify-between items-center border-t border-[#e8e0d0]">
              <span className="text-[11px] font-bold text-[#999990] uppercase tracking-widest">Authorized Total</span>
              <span className="font-playfair text-3xl font-bold text-[#1a1a1a]">{isCrypto ? "29 USDC" : "$29.00"}</span>
            </div>
          </div>

          {/* PAYPAL INTERFACE */}
          {isPayPal && !finished && !running && (
            <div className="space-y-4 pt-4 animate-in fade-in slide-in-from-bottom-2">
              <PayPalButtons 
                style={{ layout: "vertical", shape: "rect", label: "checkout" }}
                createOrder={createOrder}
                onApprove={onApprove}
                onError={(err) => {
                  setPaypalError("PayPal gateway synchronization failed. Verify connection.");
                  setFinished(true);
                  setRunning(false);
                }}
              />
              <p className="text-center text-[10px] text-[#999990] font-bold uppercase tracking-widest">Secure transaction via PayPal Inc.</p>
            </div>
          )}

          {/* PROTOCOL TRACKER */}
          {(running || finished) && (
            <div className="bg-white border border-[#e8e0d0] rounded-2xl overflow-hidden shadow-sm animate-in fade-in zoom-in-95 duration-500">
              <div className="p-4 border-b border-[#e8e0d0] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-xl">
                    {overall === 'success' ? "✅" : overall === 'error' ? "❌" : "⏳"}
                  </div>
                  <h3 className="font-playfair font-semibold">
                    {overall === 'processing' ? "Syncing Platform Tier..." : overall === 'success' ? "Tier Activated" : "Gateway Interrupted"}
                  </h3>
                </div>
                {running && (
                  <div className="flex items-center gap-2 text-[10px] font-bold text-[#1a4fd6] uppercase tracking-widest animate-pulse">
                    <Loader2 size={12} className="animate-spin" /> Live Sync
                  </div>
                )}
              </div>

              <div className="p-2">
                {steps.map((step: any, idx: number) => {
                  const state = getStepState(idx);
                  const isLast = idx === steps.length - 1;

                  return (
                    <div key={step.id} className="relative flex items-start gap-4 p-4">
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
          )}

          {overall === 'error' && (
            <div className="p-4 bg-[#c0392b]/5 border border-[#c0392b]/20 rounded-2xl animate-in slide-in-from-top-4 duration-500">
              <div className="text-[11px] font-bold text-[#c0392b] uppercase tracking-widest mb-1 flex items-center gap-2">
                <XCircle size={14} /> Technical Fault
              </div>
              <p className="text-xs text-[#555550] leading-relaxed">
                {paypalError || "The external payment gateway returned an invalid response. Verify credentials."}
              </p>
            </div>
          )}

          <div className="space-y-3 pt-4">
            {overall === 'idle' && !isPayPal ? (
              <Button onClick={() => setRunning(true)} className="w-full h-14 text-base font-bold bg-[#1a1a1a] hover:bg-black rounded-2xl shadow-xl shadow-black/10">
                Confirm & Activate Protocol
              </Button>
            ) : overall === 'success' ? (
              <Button asChild className="w-full h-14 text-base font-bold bg-[#2a7a4a] hover:bg-[#21623b] rounded-2xl shadow-xl shadow-[#2a7a4a]/20">
                <Link href="/">Enter Dashboard</Link>
              </Button>
            ) : overall === 'error' ? (
              <Button variant="outline" onClick={reset} className="w-full h-12 border-[#e8e0d0] rounded-xl font-bold">
                Retry Gateway Sync
              </Button>
            ) : (running || (isPayPal && activeStep > 0 && !finished)) ? (
              <Button disabled className="w-full h-14 bg-[#999990] rounded-2xl opacity-60">
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Finalizing Settlement...
              </Button>
            ) : null}
          </div>

          <footer className="mt-20 py-8 border-t border-[#e8e0d0] flex flex-col items-center gap-6 opacity-30 grayscale hover:opacity-60 transition-opacity duration-700">
            <BrandingBlock hideSignature logoSize={10} />
            <div className="text-[9px] uppercase tracking-[0.3em] text-[#999990] font-bold text-center">
              © 2026 EVURO INC · technical gateway · secure settlement
            </div>
          </footer>
        </main>
      </div>
    </PayPalScriptProvider>
  );
}
