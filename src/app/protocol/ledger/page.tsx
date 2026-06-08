'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Copy, Check, ExternalLink, ShieldCheck, Cpu, Database, Activity, FileText, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const LOGO_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9843037033-ce692.firebasestorage.app/o/Screenshot_20251002-162912.png?alt=media&token=e5c5b276-dca3-41df-9cb4-8a28bbd427e2";

// ── Data ──────────────────────────────────────────────────────────────────────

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

const ACTIVITY = [
  { id:1, icon:"🐾", ico:"bg-emerald-500/10", title:"Dog Health SBT Updated",   sub:"DogHealthSBT · Max · Event #47",               time:"2 hours ago",   amt:"Evuro Sponsored",  amtC:"text-sky-400", tx:"0x9f2a...41c3", d:"0.06s" },
  { id:2, icon:"📡", ico:"bg-sky-500/10", title:"Scoop Event Anchored",      sub:"ScoopEventRegistry · Hash: 0xd3f1...",          time:"2 hours ago",   amt:"Gas: $0.00",       amtC:"text-slate-400",  tx:"0x7c4b...9f20", d:"0.12s" },
  { id:3, icon:"🔑", ico:"bg-purple-500/10", title:"Clinic Access NFT Minted",  sub:"ScooperAccessNFT · Tier: Clinic · Exp Jun 3",  time:"May 3, 2026",   amt:"$29.00 USDC",      amtC:"text-emerald-400",  tx:"0x1a3d...77be", d:"0.18s" },
  { id:4, icon:"🔧", ico:"bg-sky-500/10", title:"Device NFT Minted",         sub:"ScooperDeviceNFT · Serial: 4X92-KL01",        time:"Apr 12, 2026",  amt:"Verified Purchase", amtC:"text-sky-400", tx:"0x4e12...bb90", d:"0.22s" },
];

const RECEIPTS = [
  { id:"RC-0147", date:"Jun 05, 2026", title:"Session Unlock · Guardian", amt:"$9.00", method:"STRIPE_WEB2", status:"CONFIRMED", hash:"0x7c4b...9f20" },
  { id:"RC-0142", date:"May 03, 2026", title:"Clinic Access Pass", amt:"$29.00", method:"USDC_WEB3", status:"CONFIRMED", hash:"0x1a3d...77be" },
];

export default function TechnicalLedgerPage() {
  const [activeTab, setActiveTab] = useState<'registry' | 'activity' | 'receipts'>('registry');
  const [copied, setCopied] = useState(false);
  const [expandedReceipt, setExpandedReceipt] = useState<string | null>(null);

  const handleCopy = () => {
    navigator.clipboard.writeText(WALLET.fullAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const BrandingBlock = () => (
    <div className="flex flex-col items-center mt-12 mb-8 opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
      <div className="relative w-16 h-16">
        <img src={LOGO_URL} alt="ScooperLeash Logo" className="w-full h-full object-cover rounded-md" />
      </div>
      <div className="flex flex-col items-center relative h-[60px] justify-start">
        <span className="text-[10px] uppercase tracking-[0.2em] text-amber-500 font-bold mt-[12px] z-10">
          Daily Wellness Index
        </span>
        <span className="text-[8px] uppercase tracking-[0.3em] text-[#39FF14] font-mono absolute top-[40px] whitespace-nowrap">
          Design by Maximuseneca
        </span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0d2260] text-[#ddeeff] font-syne relative overflow-x-hidden">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:wght@300;400;500&family=Lora:ital,wght@0,400;0,500;1,400&display=swap');
        
        .font-mono-tech { font-family: 'DM Mono', monospace; }
        .font-serif-tech { font-family: 'Lora', serif; }

        .si-root-glow::before {
          content: '';
          position: fixed; inset: 0;
          background:
            radial-gradient(ellipse 80% 50% at 80% 10%,  rgba(56,216,255,0.07) 0%, transparent 60%),
            radial-gradient(ellipse 60% 60% at 10% 90%,  rgba(56,100,255,0.10) 0%, transparent 55%),
            radial-gradient(ellipse 100% 40% at 50% 50%, rgba(13,34,96,0.60)   0%, transparent 80%);
          pointer-events: none; z-index: 0;
        }

        .shimmer-bar {
          height: 3px;
          background: linear-gradient(90deg, transparent, #38d8ff, #b8a0ff, #38d8ff, transparent);
          background-size: 200% 100%;
          animation: shimmer 3s ease infinite;
        }

        @keyframes shimmer {
          0%   { background-position: -100% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>

      <div className="si-root-glow" />

      <header className="sticky top-0 z-50 bg-[#0d2260]/88 backdrop-blur-xl border-b border-sky-400/10 px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-sky-400/60 hover:text-sky-400 transition-colors uppercase text-[10px] font-bold tracking-widest">
          <ArrowLeft size={14} /> Back
        </Link>
        <div className="text-[11px] font-bold uppercase tracking-widest">Technical Ledger</div>
        <div className="flex items-center gap-2 px-3 py-1 bg-sky-400/10 border border-sky-400/20 rounded-full">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,240,164,0.5)] animate-pulse" />
          <span className="font-mono-tech text-[9px] text-sky-400 tracking-tighter">Chain_V4: Live</span>
        </div>
      </header>

      <nav className="flex px-6 border-b border-sky-400/10 bg-[#0d2260]/50 backdrop-blur-md">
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

      <main className="max-w-lg mx-auto p-6 space-y-6 pb-32">
        
        <div className="bg-sky-400/5 border border-sky-400/20 rounded-lg p-4">
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-sky-400 mb-2">
            <ShieldCheck size={12} />
            Provenance Layer
          </div>
          <p className="font-serif-tech italic text-[12px] text-sky-400/80 leading-relaxed">
            The Invisible Chain Architecture provides deterministic proof of biometric scans, ensuring hardware provenance and health data integrity via non-custodial hashing.
          </p>
        </div>

        {activeTab === 'registry' && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="relative overflow-hidden bg-gradient-to-br from-[#1a3bb8] to-[#1530a0] border border-sky-400/30 rounded-xl shadow-2xl">
              <div className="shimmer-bar" />
              <div className="p-5 space-y-6">
                <div className="flex items-start justify-between">
                  <div className="space-y-4">
                    <div className="text-[8px] uppercase tracking-[0.25em] text-sky-400/60 font-bold">Identity Registry</div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400/20 to-sky-400/40 border border-sky-400/30 flex items-center justify-center text-xl">
                        🐾
                      </div>
                      <div>
                        <div className="text-lg font-bold">Scooper_Vault</div>
                        <div className="font-mono-tech text-[10px] text-sky-400/60 uppercase tracking-tighter">Status: Authorized Access</div>
                      </div>
                    </div>
                  </div>
                  <div className="px-3 py-1 bg-emerald-400/10 border border-emerald-400/30 rounded-full text-[9px] font-bold text-emerald-400 uppercase tracking-widest">
                    Active
                  </div>
                </div>

                <div className="space-y-2">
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

                <div className="grid grid-cols-3 border-t border-sky-400/10 pt-4">
                  <div className="text-center border-r border-sky-400/10">
                    <span className="block font-mono-tech text-xl text-sky-400 leading-none mb-1">{WALLET.stats.scoops}</span>
                    <span className="text-[8px] uppercase tracking-widest text-sky-400/40 font-bold">Scoops</span>
                  </div>
                  <div className="text-center border-r border-sky-400/10">
                    <span className="block font-mono-tech text-xl text-sky-400 leading-none mb-1">{WALLET.stats.txs}</span>
                    <span className="text-[8px] uppercase tracking-widest text-sky-400/40 font-bold">Events</span>
                  </div>
                  <div className="text-center">
                    <span className="block font-mono-tech text-xl text-sky-400 leading-none mb-1">{WALLET.stats.gas}</span>
                    <span className="text-[8px] uppercase tracking-widest text-sky-400/40 font-bold">Gas Fee</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-[9px] uppercase tracking-[0.25em] text-sky-400/40 font-bold px-1">Hardware & Asset Registry</div>
              <div className="flex flex-wrap gap-2">
                {WALLET.nfts.map((nft) => (
                  <div 
                    key={nft.k}
                    className={cn(
                      "flex items-center gap-2 px-3 py-2 rounded-md border text-[10px] font-mono-tech font-medium transition-all hover:-translate-y-0.5",
                      nft.k === 'device' && "bg-sky-400/10 border-sky-400/20 text-sky-400",
                      nft.k === 'access' && "bg-purple-400/10 border-purple-400/20 text-purple-400",
                      nft.k === 'sbt' && "bg-emerald-400/10 border-emerald-400/20 text-emerald-400"
                    )}
                  >
                    <span>{nft.icon}</span>
                    <span>{nft.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'activity' && (
          <div className="space-y-1 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {ACTIVITY.map((act) => (
              <div key={act.id} className="group grid grid-cols-[42px_1fr_auto] gap-4 py-4 border-b border-sky-400/10 items-start">
                <div className={cn("w-10 h-10 rounded-full flex items-center justify-center text-lg", act.ico)}>
                  {act.icon}
                </div>
                <div className="space-y-1">
                  <div className="text-sm font-bold text-sky-100">{act.title}</div>
                  <div className="font-mono-tech text-[9px] text-sky-400/60 leading-tight">{act.sub}</div>
                  <a href="#" className="inline-flex items-center gap-1 font-mono-tech text-[9px] text-sky-400/40 hover:text-sky-400 transition-colors">
                    TX: {act.tx} <ExternalLink size={8} />
                  </a>
                </div>
                <div className="text-right">
                  <div className={cn("font-mono-tech text-[11px] font-medium mb-1", act.amtC)}>{act.amt}</div>
                  <div className="text-[9px] text-sky-400/40 font-bold uppercase tracking-widest">{act.time}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'receipts' && (
          <div className="space-y-3 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {RECEIPTS.map((rcpt) => (
              <div 
                key={rcpt.id}
                className={cn(
                  "bg-gradient-to-br from-[#1a3bb8] to-[#1530a0] border border-sky-400/10 rounded-lg overflow-hidden transition-all",
                  expandedReceipt === rcpt.id ? "border-sky-400/40 shadow-xl" : "hover:border-sky-400/20"
                )}
              >
                <button 
                  onClick={() => setExpandedReceipt(expandedReceipt === rcpt.id ? null : rcpt.id)}
                  className="w-full p-4 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-sky-400/10 flex items-center justify-center text-sky-400">
                      <FileText size={16} />
                    </div>
                    <div className="text-left">
                      <div className="text-sm font-bold">{rcpt.title}</div>
                      <div className="font-mono-tech text-[9px] text-sky-400/40">{rcpt.date}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="font-mono-tech text-sm font-bold">{rcpt.amt}</div>
                      <div className="text-[8px] uppercase tracking-widest font-bold text-sky-400/40">{rcpt.status}</div>
                    </div>
                    <ChevronDown size={14} className={cn("text-sky-400/40 transition-transform", expandedReceipt === rcpt.id && "rotate-180")} />
                  </div>
                </button>

                <div className={cn(
                  "grid transition-all duration-300",
                  expandedReceipt === rcpt.id ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                )}>
                  <div className="overflow-hidden bg-black/10 border-t border-sky-400/10">
                    <div className="p-4 space-y-3">
                      {[
                        { l: "Transaction ID", v: rcpt.id },
                        { l: "Method", v: rcpt.method },
                        { l: "Settlement Layer", v: "Polygon Mainnet" },
                        { l: "Hash", v: rcpt.hash, c: "text-sky-400 underline" },
                      ].map((row, i) => (
                        <div key={i} className="flex justify-between items-start text-[10px] border-b border-sky-400/5 pb-2 last:border-0">
                          <span className="text-sky-400/40 uppercase tracking-widest font-bold">{row.l}</span>
                          <span className={cn("font-mono-tech text-right max-w-[200px] break-all", row.c || "text-sky-200")}>{row.v}</span>
                        </div>
                      ))}
                      <div className="flex gap-2 pt-2">
                        <Button variant="outline" size="sm" className="flex-1 bg-transparent border-sky-400/20 text-[9px] h-8 uppercase tracking-widest font-bold text-sky-400 hover:bg-sky-400/10">
                          Download PDF
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1 bg-sky-400 text-black border-none text-[9px] h-8 uppercase tracking-widest font-bold hover:bg-sky-300">
                          View Explorer
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="text-center pt-8 border-t border-sky-400/10">
          <p className="font-serif-tech italic text-[10px] text-sky-400/30 leading-relaxed">
            Technical Registry — Protocol V4.0.0<br />
            Deterministic verification for health provenance.<br />
            © 2026 EVURO INC
          </p>
        </div>

        <BrandingBlock />
      </main>
    </div>
  );
}
