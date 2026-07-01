'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Copy, Check, ShieldCheck, Cpu, Database } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { BrandingBlock } from '@/components/app/BrandingBlock';

const WALLET = {
  address:     "0x3f5C...a8Bd",
  fullAddress: "0x3f5CE596db0d83d3c66E0a4DbCB8c3c2b22a8Bd",
  stats:       { scoops: 47, txs: 6, gas: "$0.00" },
  nfts: [
    { k:"device", label:"ScooperLeash #0147", icon:"🔧" },
    { k:"access", label:"Clinic Access Pass", icon:"🔑" },
    { k:"sbt",    label:"Max · Health SBT",   icon:"🐾" },
  ],
};

export default function TechnicalLedgerPage() {
  const [activeTab, setActiveTab] = useState<'registry' | 'activity' | 'receipts'>('registry');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(WALLET.fullAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#0d2260] text-[#ddeeff] font-syne relative overflow-x-hidden">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:wght@300;400;500&family=Lora:ital,wght@0,400;0,500;1,400&display=swap');
        .font-mono-tech { font-family: 'DM Mono', monospace; }
        .font-serif-tech { font-family: 'Lora', serif; }
        .si-root-glow::before {
          content: ''; position: fixed; inset: 0;
          background:
            radial-gradient(ellipse 80% 50% at 80% 10%,  rgba(56,216,255,0.07) 0%, transparent 60%),
            radial-gradient(ellipse 60% 60% at 10% 90%,  rgba(56,100,255,0.10) 0%, transparent 55%);
          pointer-events: none; z-index: 0;
        }
      `}</style>

      <div className="si-root-glow" />

      <header className="sticky top-0 z-40 bg-[#0d2260]/80 backdrop-blur-xl border-b border-sky-400/10 px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-sky-400/60 hover:text-sky-400 transition-colors uppercase text-[10px] font-bold tracking-widest">
          <ArrowLeft size={14} /> Back
        </Link>
        <div className="flex items-center gap-2 px-3 py-1 bg-sky-400/10 border border-sky-400/20 rounded-full">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono-tech text-[9px] text-sky-400">Chain_V4: Live</span>
        </div>
      </header>

      <nav className="flex px-6 border-b border-sky-400/10 bg-[#0d2260]/50 backdrop-blur-md sticky top-[56px] z-30">
        {(['registry', 'activity', 'receipts'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "px-4 py-3 text-[10px] font-bold uppercase tracking-widest border-b-2 transition-all",
              activeTab === tab ? "border-sky-400 text-sky-400" : "border-transparent text-sky-400/40 hover:text-sky-400/60"
            )}
          >
            {tab}
          </button>
        ))}
      </nav>

      <main className="max-w-lg mx-auto p-6 space-y-8 pb-32">
        <div className="bg-sky-400/5 border border-sky-400/20 rounded-lg p-5">
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-sky-400 mb-3">
            <ShieldCheck size={14} />
            Technical Layer Verification
          </div>
          <p className="font-serif-tech italic text-sm text-sky-400/80 leading-relaxed">
             Deterministic proof of biometric scans, hardware provenance, and health data integrity via non-custodial hashing for scooperleash.com.
          </p>
        </div>

        {activeTab === 'registry' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
            <div className="relative overflow-hidden bg-gradient-to-br from-[#1a3bb8] to-[#1530a0] border border-sky-400/30 rounded-2xl shadow-2xl p-6">
                <div className="flex items-start justify-between mb-8">
                  <div className="space-y-1">
                    <div className="text-[8px] uppercase tracking-[0.25em] text-sky-400/60 font-bold">Identity Registry</div>
                    <div className="text-xl font-bold">Scooper_Vault</div>
                    <div className="font-mono-tech text-[9px] text-sky-400/60 uppercase tracking-tighter">Status: Authorized Access</div>
                  </div>
                  <div className="px-3 py-1 bg-emerald-400/10 border border-emerald-400/30 rounded-full text-[9px] font-bold text-emerald-400 uppercase tracking-widest">
                    Active
                  </div>
                </div>

                <div className="space-y-2 mb-8">
                  <div className="text-[8px] uppercase tracking-widest text-sky-400/60 font-bold">Primary Gateway</div>
                  <div className="flex items-center justify-between p-3 bg-black/20 rounded-lg border border-sky-400/10">
                    <div className="font-mono-tech text-xs text-sky-400">{WALLET.address}</div>
                    <button 
                      onClick={handleCopy}
                      className={cn(
                        "px-3 py-1 text-[9px] uppercase font-bold tracking-widest rounded transition-all border",
                        copied ? "text-emerald-400 border-emerald-400/30 bg-emerald-400/5" : "text-sky-400/60 border-sky-400/20 hover:text-sky-400"
                      )}
                    >
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 border-t border-sky-400/10 pt-6">
                  <div className="text-center border-r border-sky-400/10">
                    <span className="block font-mono-tech text-2xl text-sky-400 leading-none mb-1">{WALLET.stats.scoops}</span>
                    <span className="text-[8px] uppercase tracking-widest text-sky-400/40 font-bold">Scoops</span>
                  </div>
                  <div className="text-center border-r border-sky-400/10">
                    <span className="block font-mono-tech text-2xl text-sky-400 leading-none mb-1">{WALLET.stats.txs}</span>
                    <span className="text-[8px] uppercase tracking-widest text-sky-400/40 font-bold">Events</span>
                  </div>
                  <div className="text-center">
                    <span className="block font-mono-tech text-2xl text-sky-400 leading-none mb-1">{WALLET.stats.gas}</span>
                    <span className="text-[8px] uppercase tracking-widest text-sky-400/40 font-bold">Gas Fee</span>
                  </div>
                </div>
            </div>
          </div>
        )}

        <footer className="mt-20 pt-12 border-t border-sky-400/10 flex flex-col items-center gap-8 opacity-20 grayscale hover:opacity-60 transition-opacity duration-700">
          <BrandingBlock logoSize={10} hideSignature textColor="text-sky-400" />
          <div className="text-[9px] uppercase tracking-[0.3em] text-sky-400/60 font-bold">
            © 2026 EVURO INC · ARCHIVAL_TECHNICAL_LEDGER
          </div>
        </footer>
      </main>
    </div>
  );
}
