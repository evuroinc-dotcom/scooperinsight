'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import { useToast } from '@/hooks/use-toast';

const PAYPAL_CLIENT_ID = "AQ9wBzuzodTcNID_aMhG2Ztib0Xfu5WjpiwoW90bScZqAZ2xk0WewO5Hu72ZaHfk0wgfLttVZF6YvHWF";

const PAYPAL_STEPS = [
  { id: "confirmed", title: "Gateway Active", sub: "PayPal Checkout instance initialized", time: "0:00" },
  { id: "auth", title: "Buyer Approval", sub: "Waiting for PayPal authentication", time: "0:02" },
  { id: "capture", title: "Payment Captured", sub: "Secure settlement on PayPal registry", time: "0:05" },
  { id: "sync", title: "Account Active", sub: "Clinic Tier authorized by PayPal signal", time: "0:08" },
  { id: "done", title: "You're In", sub: "Clinic Dashboard is now unlocked", time: "0:10" },
];

export default function CheckoutPage() {
  const [activeStep, setActive] = useState(0);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const [paypalError, setPaypalError] = useState<string | null>(null);
  const { toast } = useToast();

  const getStepState = (idx: number) => {
    if (idx < activeStep) return "done";
    if (idx === activeStep) return running && !finished ? "active" : finished ? "done" : "wait";
    return "wait";
  };

  const overall = finished
    ? (paypalError ? "error" : "success")
    : running ? "processing" : "idle";

  const createOrder = async () => {
    try {
      setRunning(true);
      setFinished(false);
      setPaypalError(null);
      setActive(1); 
      
      const response = await fetch("/api/paypal/orders", { 
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({})
      });
      
      const orderData = await response.json();
      
      if (orderData.id) {
        return orderData.id;
      } else {
        const errorDetail = orderData?.details?.[0];
        throw new Error(errorDetail?.description || "Could not initialize order.");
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
      setActive(2);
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

      setActive(3);
      await new Promise(r => setTimeout(r, 1200));
      setActive(4);
      setFinished(true);
      setRunning(false);
      
      toast({
        title: "Session Activated",
        description: "Clinic Tier features are now unlocked.",
      });
    } catch (err: any) {
      setPaypalError(err.message);
      setFinished(true);
      setRunning(false);
    }
  };

  const onShippingAddressChange = async (data: any, actions: any) => {
    const response = await fetch(`/api/paypal/orders/${data.orderID}/shipping-address`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ address: data.shippingAddress }),
    });

    if (!response.ok) return actions.reject();
    return actions.resolve();
  };

  const onShippingOptionsChange = async (data: any, actions: any) => {
    const response = await fetch(`/api/paypal/orders/${data.orderID}/shipping-option`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ optionId: data.selectedShippingOption?.id }),
    });

    if (!response.ok) return actions.reject();
    const { newAmount, currencyCode } = await response.json();

    return actions.order.patch([
      {
        op: 'replace',
        path: "/purchase_units/@reference_id=='scooper_clinic_monthly'/amount",
        value: {
          currency_code: currencyCode,
          value: newAmount,
        },
      },
    ]);
  };

  return (
    <PayPalScriptProvider options={{ 
      clientId: PAYPAL_CLIENT_ID,
      currency: "USD",
      intent: "capture",
      "enable-funding": "paylater"
    }}>
      <div className="min-h-screen bg-[#f5f0e8] text-[#1a1a1a] font-sans selection:bg-[#1a4fd6]/10 pb-20">
        <style jsx global>{`
          .font-playfair { font-family: 'Playfair Display', serif; }
          .font-jetbrains { font-family: 'JetBrains Mono', monospace; }
          .step-ico.active { animation: pulse-ico 1.4s ease infinite; }
          @keyframes pulse-ico {
            0%, 100% { box-shadow: 0 0 0 0 rgba(26,79,214,0.35); }
            50% { box-shadow: 0 0 0 8px rgba(26,79,214,0); }
          }
        `}</style>

        <main className="max-w-lg mx-auto p-6 space-y-6 pt-12">
          <div className="flex items-center justify-between mb-8">
            <Link href="/" className="text-[#999990] hover:text-[#1a1a1a] transition-colors flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
               <ArrowLeft size={14} /> Dashboard
            </Link>
            <div className="flex items-center gap-2 px-3 py-1 bg-[#2a7a4a]/5 border border-[#2a7a4a]/20 rounded-full text-[10px] font-bold text-[#2a7a4a] uppercase tracking-widest">
              <ShieldCheck size={12} /> Secure Protocol Activation
            </div>
          </div>

          <h1 className="font-playfair text-3xl font-bold text-[#1a4fd6] text-center mb-8">Session Activation</h1>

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
                { l: "Gateway", v: "PayPal Live SDK", c: "text-[#1a1a1a]" },
              ].map((row: any, i) => (
                <div key={i} className="flex justify-between text-sm border-b border-[#f5f0e8] pb-2 last:border-0 last:pb-0">
                  <span className="text-[#555550]">{row.l}</span>
                  <span className={cn("font-jetbrains font-medium", row.c)}>{row.v}</span>
                </div>
              ))}
            </div>
            <div className="bg-[#f5f0e8] p-5 flex justify-between items-center border-t border-[#e8e0d0]">
              <span className="text-[11px] font-bold text-[#999990] uppercase tracking-widest">Authorized Total</span>
              <span className="font-playfair text-3xl font-bold text-[#1a1a1a]">$29.00</span>
            </div>
          </div>

          {!finished && !running && (
            <div className="space-y-4 pt-4 animate-in fade-in slide-in-from-bottom-2">
              <PayPalButtons 
                style={{ layout: "vertical", shape: "rect", label: "checkout" }}
                createOrder={createOrder}
                onApprove={onApprove}
                onShippingAddressChange={onShippingAddressChange}
                onShippingOptionsChange={onShippingOptionsChange}
                onError={(err) => {
                  console.error('PayPal Error:', err);
                  setPaypalError("PayPal gateway synchronization failed.");
                  setFinished(true);
                  setRunning(false);
                }}
              />
            </div>
          )}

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
              </div>

              <div className="p-2">
                {PAYPAL_STEPS.map((step: any, idx: number) => {
                  const state = getStepState(idx);
                  return (
                    <div key={step.id} className="relative flex items-start gap-4 p-4">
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
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="space-y-3 pt-4">
            {overall === 'success' ? (
              <Button asChild className="w-full h-14 text-base font-bold bg-[#2a7a4a] hover:bg-[#21623b] rounded-2xl shadow-xl shadow-[#2a7a4a]/20">
                <Link href="/">Enter Dashboard</Link>
              </Button>
            ) : overall === 'error' ? (
              <Button variant="outline" onClick={() => { setRunning(false); setFinished(false); setPaypalError(null); setActive(0); }} className="w-full h-12 border-[#e8e0d0] rounded-xl font-bold">
                Retry Gateway Sync
              </Button>
            ) : null}
          </div>
        </main>
      </div>
    </PayPalScriptProvider>
  );
}
