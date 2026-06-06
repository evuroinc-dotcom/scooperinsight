
'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, Lock, ShieldCheck, Zap, BookOpen, Activity, ArrowLeft, Cpu, Terminal } from 'lucide-react';
import { cn } from '@/lib/utils';

const BrandingBlock = ({ className }: { className?: string }) => (
  <div className={cn("flex flex-col items-center", className)}>
    <div className="font-playfair text-xl text-slate-900 font-bold tracking-tight leading-none">
      Scooper<span className="text-amber-500 font-normal italic">Insight</span>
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

export default function PlansArchitecturePage() {
  return (
    <div className="plans-page-wrapper">
      <style jsx global>{`
        :root {
          --sunny: #fffcf0;
          --sunny-dark: #fef3c7;
          --ink: #0f172a;
          --gold: #d97706;
          --gold-light: #fbbf24;
          --primary-blue: #3b82f6;
          --success-green: #22c55e;
          --accent-purple: #a855f7;
          --neon-green: #39FF14;
        }

        .plans-page-wrapper {
          background: var(--sunny);
          color: var(--ink);
          font-family: 'Inter', sans-serif;
          min-height: 100vh;
          position: relative;
          overflow-x: hidden;
        }

        .plans-page-wrapper::before {
          content: '';
          position: fixed; inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='400' height='400' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E");
          pointer-events: none; z-index: 10;
        }

        .page-container { 
          max-width: 1140px; 
          margin: 0 auto; 
          padding: 40px 24px 100px;
          position: relative;
          z-index: 1;
        }

        .masthead {
          display: flex; justify-content: space-between; align-items: flex-start;
          margin-bottom: 60px;
        }

        .title-section { text-align: center; margin-bottom: 60px; }
        .main-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(32px, 5vw, 56px);
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 20px;
        }
        .main-sub {
          max-width: 600px;
          margin: 0 auto;
          font-size: 18px;
          color: #64748b;
          line-height: 1.6;
        }

        .tier-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          margin-bottom: 80px;
        }

        .tier-card {
          background: white;
          border: 1px solid rgba(0,0,0,0.05);
          border-radius: 24px;
          padding: 40px 32px;
          display: flex;
          flex-direction: column;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 10px 40px -10px rgba(0,0,0,0.05);
          position: relative;
        }
        .tier-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 60px -15px rgba(217, 119, 6, 0.1);
          border-color: var(--gold-light);
        }
        .tier-card.featured {
          border: 2px solid var(--gold);
          transform: scale(1.05);
          z-index: 2;
        }

        .featured-badge {
          position: absolute;
          top: -12px; left: 50%;
          transform: translateX(-50%);
          background: var(--gold);
          color: white;
          padding: 4px 16px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .tier-icon-wrap {
          width: 48px; height: 48px;
          border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          margin-bottom: 24px;
        }
        .tier-icon-scout { background: #f1f5f9; color: #64748b; }
        .tier-icon-guardian { background: #eff6ff; color: var(--primary-blue); }
        .tier-icon-elite { background: #fffbeb; color: var(--gold); }

        .tier-name { font-size: 24px; font-weight: 800; margin-bottom: 8px; }
        .tier-price { font-size: 36px; font-weight: 800; margin-bottom: 20px; display: flex; align-items: baseline; gap: 4px; }
        .tier-price span { font-size: 14px; color: #64748b; font-weight: 400; }

        .tier-report-badge {
          background: var(--sunny-dark);
          color: var(--gold);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.05em;
          padding: 6px 12px;
          border-radius: 8px;
          margin-bottom: 24px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          text-transform: uppercase;
        }

        .feature-list { list-style: none; padding: 0; margin-bottom: 32px; flex-grow: 1; }
        .feature-item {
          display: flex; align-items: center; gap: 12px;
          font-size: 14px;
          margin-bottom: 12px;
          color: #475569;
        }
        .feature-item.locked { color: #94a3b8; opacity: 0.7; }

        .protocol-section {
          background: #f8fafc;
          border-radius: 32px;
          padding: 48px;
          border: 1px solid #e2e8f0;
          position: relative;
        }
        
        .spec-label {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.3em;
          color: #94a3b8;
          display: block;
          margin-bottom: 24px;
        }

        .invisible-chain-nest {
          background: white;
          border: 1px solid #cbd5e1;
          border-radius: 16px;
          padding: 32px;
          margin-top: 32px;
        }

        @media (max-width: 1024px) {
          .tier-grid { grid-template-columns: 1fr; max-width: 500px; margin-left: auto; margin-right: auto; }
          .protocol-section { padding: 32px 24px; }
        }
      `}</style>

      <div className="page-container">
        <header className="masthead">
          <Link href="/" className="hover:opacity-80 transition-opacity">
            <BrandingBlock />
          </Link>
          <Button variant="ghost" asChild className="hover:bg-amber-50 rounded-full h-12 px-6">
            <Link href="/"><ArrowLeft className="mr-2 h-4 w-4" /> Dashboard</Link>
          </Button>
        </header>

        <section className="title-section">
          <h1 className="main-title">Data Access Architecture</h1>
          <p className="main-sub">
            The wellness economy for dogs. Choose the health intelligence format that fits your journey.
          </p>
        </section>

        <div className="tier-grid">
          {/* SCOUT */}
          <div className="tier-card">
            <div className="tier-icon-wrap tier-icon-scout">
              <Zap size={24} />
            </div>
            <h3 className="tier-name">Scout</h3>
            <div className="tier-price">$0 <span>/ month</span></div>
            <div className="tier-report-badge">Format: Quick Snapshot</div>
            <ul className="feature-list">
              <li className="feature-item"><Check size={16} className="text-success-green" /> Top-line Scores</li>
              <li className="feature-item"><Check size={16} className="text-success-green" /> Immediate Health Alerts</li>
              <li className="feature-item locked"><Lock size={14} /> Narrative Wellness Journal</li>
              <li className="feature-item locked"><Lock size={14} /> Raw spectral data</li>
            </ul>
            <Button variant="outline" className="w-full h-12 rounded-xl border-slate-200">Current Tier</Button>
          </div>

          {/* GUARDIAN */}
          <div className="tier-card featured">
            <div className="featured-badge">Standard</div>
            <div className="tier-icon-wrap tier-icon-guardian">
              <BookOpen size={24} />
            </div>
            <h3 className="tier-name">Guardian</h3>
            <div className="tier-price">$9 <span>/ month</span></div>
            <div className="tier-report-badge" style={{ background: '#eff6ff', color: 'var(--primary-blue)' }}>Format: Wellness Journal</div>
            <ul className="feature-list">
              <li className="feature-item"><Check size={16} className="text-success-green" /> Narrative AI Summaries</li>
              <li className="feature-item"><Check size={16} className="text-success-green" /> Behavioral Lifestyle Trends</li>
              <li className="feature-item"><Check size={16} className="text-success-green" /> Shareable PDF Reports</li>
              <li className="feature-item locked"><Lock size={14} /> Vet-Grade Biometrics</li>
            </ul>
            <Button className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all active:scale-[0.98]">Upgrade to Guardian</Button>
          </div>

          {/* ELITE */}
          <div className="tier-card">
            <div className="tier-icon-wrap tier-icon-elite">
              <Activity size={24} />
            </div>
            <h3 className="tier-name">Elite</h3>
            <div className="tier-price">$29 <span>/ month</span></div>
            <div className="tier-report-badge" style={{ background: '#fffbeb', color: 'var(--gold)' }}>Format: Clinical Precision</div>
            <ul className="feature-list">
              <li className="feature-item"><Check size={16} className="text-success-green" /> Raw 18-Band NIR Data</li>
              <li className="feature-item"><Check size={16} className="text-success-green" /> Direct Vet Dashboard Link</li>
              <li className="feature-item"><Check size={16} className="text-success-green" /> Metabolic Marker Ledger</li>
              <li className="feature-item"><Check size={16} className="text-success-green" /> Soulbound Health SBT</li>
            </ul>
            <Button variant="outline" className="w-full h-12 rounded-xl border-amber-200 text-amber-700 hover:bg-amber-50">Upgrade to Elite</Button>
          </div>
        </div>

        <div className="protocol-section">
          <span className="spec-label">Internal Documentation — Protocol v4.0</span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
               <h2 className="text-3xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                <Cpu className="text-blue-500" />
                Technical Protocol Layer
              </h2>
              <p className="text-slate-500 max-w-2xl text-sm leading-relaxed">
                The technical baseline for ScooperInsight hardware. This layer handles the encrypted transmission of 18-band spectral absorbance packets from the ESP32-NIR sensor to the mobile gateway.
              </p>
            </div>
            <Badge variant="outline" className="h-8 border-slate-300 bg-white font-mono text-[10px] tracking-widest text-slate-500 px-4 uppercase">Status: Live · CAL_SYNC: OK</Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="p-5 border border-slate-200 bg-white rounded-xl flex items-start gap-4">
              <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                <Terminal size={16} />
              </div>
              <div>
                <h4 className="font-bold text-xs uppercase tracking-widest text-slate-400 mb-1">Spectral Deconvolution</h4>
                <p className="text-[13px] text-slate-600">On-device 32-bit floating point processing of NIR absorbance per wavelength (850nm - 1750nm).</p>
              </div>
            </div>
            <div className="p-5 border border-slate-200 bg-white rounded-xl flex items-start gap-4">
              <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center text-green-600 shrink-0">
                <Activity size={16} />
              </div>
              <div>
                <h4 className="font-bold text-xs uppercase tracking-widest text-slate-400 mb-1">Drift Correction</h4>
                <p className="text-[13px] text-slate-600">Integrated thermal monitoring adjusts spectral baseline relative to ambient LED shift (+/- 0.024A).</p>
              </div>
            </div>
          </div>

          <div className="invisible-chain-nest">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-1.5 h-4 bg-amber-500 rounded-full" />
              <h3 className="font-bold text-sm uppercase tracking-[0.2em] text-slate-900">Invisible Chain Implementation</h3>
            </div>
            <p className="text-xs text-slate-500 mb-8 max-w-xl leading-relaxed">
              Automated blockchain provenance for device telemetry. This layer handles the soulbound credentialing of health records without requiring user-facing wallet interactions.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 font-mono text-[11px]">
              <div className="space-y-2">
                <span className="text-slate-400 font-bold block">01: HARDWARE PROOF</span>
                <p className="text-slate-600">ERC-721 Hardware Proof linking the physical ScooperLeash SN to the owner's EOA gateway.</p>
              </div>
              <div className="space-y-2">
                <span className="text-slate-400 font-bold block">02: DATA LEDGER</span>
                <p className="text-slate-600">Metadata hashing of daily 18-band spectral packets for tamper-proof archival verification.</p>
              </div>
              <div className="space-y-2">
                <span className="text-slate-400 font-bold block">03: GAS-FREE PAYMASTER</span>
                <p className="text-slate-600">Hybrid fiat-to-onchain orchestration ensuring seamless background provenance sync.</p>
              </div>
            </div>
          </div>
        </div>

        <footer className="mt-20 pt-8 border-t border-slate-200 flex flex-col items-center gap-8">
          <div className="w-full flex justify-between items-center text-[10px] uppercase tracking-widest text-slate-400">
             <p>© 2026 SCOOPERINSIGHT INC</p>
             <div className="flex gap-6">
                <Link href="/terms" className="hover:text-amber-600 transition-colors">Legal</Link>
                <Link href="/privacy" className="hover:text-amber-600 transition-colors">Privacy</Link>
             </div>
          </div>
          <BrandingBlock />
        </footer>
      </div>
    </div>
  );
}
