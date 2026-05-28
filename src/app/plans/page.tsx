
'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, Lock, ShieldCheck, Zap, BookOpen, Activity, ArrowLeft } from 'lucide-react';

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
        
        .brand-logo-wrap { display: flex; flex-direction: column; align-items: center; text-decoration: none; }
        .brand-logo {
          font-family: 'Playfair Display', serif;
          font-size: 32px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.02em;
          line-height: 1;
        }
        .brand-logo span { color: var(--gold); }
        
        .branding-meta { display: flex; flex-direction: column; items-center; }
        .wellness-label { 
          font-size: 10px; font-weight: 700; text-transform: uppercase; color: #fbbf24; letter-spacing: 0.15em; 
          margin-top: 12px; z-index: 10;
        }
        .attribution-label { 
          font-family: 'IBM Plex Mono', monospace; font-size: 7px; text-transform: uppercase; letter-spacing: 0.25em; color: var(--neon-green); 
          position: absolute; top: 40px; white-space: nowrap;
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

        .arch-section {
          background: white;
          border-radius: 32px;
          padding: 60px;
          border: 1px solid rgba(217, 119, 6, 0.1);
        }

        @media (max-width: 1024px) {
          .tier-grid { grid-template-columns: 1fr; max-width: 500px; margin-left: auto; margin-right: auto; }
        }
      `}</style>

      <div className="page-container">
        <header className="masthead">
          <Link href="/" className="brand-logo-wrap">
            <div className="brand-logo">SCOOPER<span>INSIGHT</span></div>
            <div className="flex flex-col items-center relative h-[60px] justify-start">
              <div className="wellness-label">Daily Wellness Index</div>
              <div className="attribution-label">Design by Maximuseneca</div>
            </div>
          </Link>
          <Button variant="ghost" asChild className="hover:bg-amber-50">
            <Link href="/"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard</Link>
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
            <Button variant="outline" className="w-full rounded-xl">Current Tier</Button>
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
            <Button className="w-full rounded-xl bg-blue-600 hover:bg-blue-700">Upgrade to Guardian</Button>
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
            <Button variant="outline" className="w-full rounded-xl border-amber-200">Upgrade to Elite</Button>
          </div>
        </div>

        <div className="arch-section">
          <Badge variant="outline" className="mb-4 border-gold text-gold uppercase tracking-widest font-mono text-[10px]">Protocol Layer</Badge>
          <h2 className="text-3xl font-bold mb-6">The Invisible Chain Architecture</h2>
          <p className="text-slate-500 mb-8">
            Our hybrid architecture bridges fiat subscription rails with a Web3 device ownership spine. 
            The owner sees only health results; we handle the provenance silently on-chain.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-slate-50 rounded-2xl">
              <h4 className="font-bold text-sm mb-2">Web2 Interface</h4>
              <p className="text-xs text-slate-500">Stripe Billing, QR Activation, and ScooperInsight Dashboard.</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl">
              <h4 className="font-bold text-sm mb-2">The Bridge</h4>
              <p className="text-xs text-slate-500">Embedded EOA Wallets and Gas-free Paymaster orchestration.</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl">
              <h4 className="font-bold text-sm mb-2">Web3 Core</h4>
              <p className="text-xs text-slate-500">Soulbound Credentials (SBT) and ERC-721 Hardware Proof.</p>
            </div>
          </div>
        </div>

        <footer className="mt-20 pt-8 border-t border-slate-200 flex justify-between items-center text-[10px] uppercase tracking-widest text-slate-400">
          <p>© 2025 SCOOPERINSIGHT INC</p>
          <div className="flex flex-col items-center">
            <div className="flex flex-col items-center relative h-[60px] justify-start">
              <span className="text-amber-400 font-bold uppercase tracking-widest text-[10px] mt-[12px] z-10">Daily Wellness Index</span>
              <span className="text-[#39FF14] text-[8px] uppercase tracking-[0.3em] font-mono absolute top-[40px] whitespace-nowrap">Design by Maximuseneca</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
