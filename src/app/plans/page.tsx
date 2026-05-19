'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Lock, ShieldCheck, Zap, BookOpen, Activity, ArrowRight, ArrowLeft } from 'lucide-react';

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
          --glass: rgba(255, 255, 255, 0.7);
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

        .hero-gradient {
          position: absolute; top: -10%; right: -10%;
          width: 60%; height: 60%;
          background: radial-gradient(circle, rgba(251, 191, 36, 0.15) 0%, transparent 70%);
          filter: blur(80px);
          z-index: 0;
        }

        .page-container { 
          max-width: 1140px; 
          margin: 0 auto; 
          padding: 40px 24px 100px;
          position: relative;
          z-index: 1;
        }

        .masthead {
          display: flex; justify-content: space-between; align-items: center;
          margin-bottom: 60px;
        }
        .brand-link { text-decoration: none; }
        .brand-logo-wrap { display: flex; flex-direction: column; align-items: flex-start; gap: 4px; }
        .brand-logo {
          font-family: 'Playfair Display', serif;
          font-size: 32px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.02em;
          line-height: 1;
        }
        .brand-logo span { color: var(--gold); }
        .wellness-index-label {
          font-size: 10px; font-weight: 700; text-transform: uppercase; color: var(--gold); letter-spacing: 0.15em; margin-top: 4px;
        }
        .brand-attribution {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 7px;
          text-transform: uppercase;
          letter-spacing: 0.25em;
          color: var(--neon-green);
          margin-top: 20px;
          margin-left: 2px;
        }

        .title-section { text-align: center; margin-bottom: 60px; }
        .title-eyebrow {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.3em;
          color: var(--gold);
          margin-bottom: 16px;
        }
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
        .tier-card.featured:hover {
          transform: translateY(-8px) scale(1.05);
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
        .feature-icon { flex-shrink: 0; }

        .arch-section {
          background: white;
          border-radius: 32px;
          padding: 60px;
          border: 1px solid rgba(217, 119, 6, 0.1);
          box-shadow: 0 40px 100px -20px rgba(0,0,0,0.03);
        }
        .arch-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }

        .stack-item {
          padding: 24px;
          background: var(--sunny);
          border-radius: 20px;
          margin-bottom: 16px;
          border: 1px solid transparent;
          transition: all 0.3s;
        }
        .stack-item:hover {
          border-color: var(--gold-light);
          background: white;
          transform: translateX(8px);
        }

        @media (max-width: 1024px) {
          .tier-grid { grid-template-columns: 1fr; max-width: 500px; margin-left: auto; margin-right: auto; }
          .arch-grid { grid-template-columns: 1fr; gap: 40px; }
          .arch-section { padding: 40px 24px; }
        }
      `}</style>

      <div className="hero-gradient"></div>

      <div className="page-container">
        <header className="masthead">
          <Link href="/" className="brand-link">
            <div className="brand-logo-wrap">
              <div className="brand-logo">EVURO<span>PET</span></div>
              <div className="wellness-index-label">Daily Wellness Index</div>
              <div className="brand-attribution">Design by Maximuseneca</div>
            </div>
          </Link>
          <Button variant="ghost" asChild className="hover:bg-amber-50">
            <Link href="/"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard</Link>
          </Button>
        </header>

        <section className="title-section">
          <p className="title-eyebrow">Transactional Architecture v2.0</p>
          <h1 className="main-title">The Wellness Economy</h1>
          <p className="main-sub">
            Bridging clinical precision with Web3 provenance. Choose the health intelligence package that fits your walk.
          </p>
        </section>

        <div className="tier-grid">
          {/* TIER 0: SCOUT */}
          <div className="tier-card">
            <div className="tier-icon-wrap tier-icon-scout">
              <Zap size={24} />
            </div>
            <h3 className="tier-name">Scout</h3>
            <div className="tier-price">$0 <span>/ month</span></div>
            
            <div className="tier-report-badge">
              <Zap size={12} /> Format: Quick Snapshot
            </div>

            <ul className="feature-list">
              <li className="feature-item"><Check size={16} className="text-success-green feature-icon" /> Daily Scoop Counter</li>
              <li className="feature-item"><Check size={16} className="text-success-green feature-icon" /> Basic Bio-Sync</li>
              <li className="feature-item"><Check size={16} className="text-success-green feature-icon" /> Device Ownership Proof</li>
              <li className="feature-item locked"><Lock size={14} className="feature-icon" /> Hydration Intelligence</li>
              <li className="feature-item locked"><Lock size={14} className="feature-icon" /> Narrative Wellness Journal</li>
              <li className="feature-item locked"><Lock size={14} className="feature-icon" /> Clinical Biometrics</li>
            </ul>

            <Button variant="outline" className="w-full h-12 rounded-xl border-slate-200">Current Plan</Button>
          </div>

          {/* TIER 1: GUARDIAN */}
          <div className="tier-card featured">
            <div className="featured-badge">Most Popular</div>
            <div className="tier-icon-wrap tier-icon-guardian">
              <BookOpen size={24} />
            </div>
            <h3 className="tier-name">Guardian</h3>
            <div className="tier-price">$9 <span>/ month</span></div>

            <div className="tier-report-badge" style={{ background: '#eff6ff', color: 'var(--primary-blue)' }}>
              <BookOpen size={12} /> Format: Wellness Journal
            </div>

            <ul className="feature-list">
              <li className="feature-item"><Check size={16} className="text-success-green feature-icon" /> <strong>All Scout Features</strong></li>
              <li className="feature-item"><Check size={16} className="text-success-green feature-icon" /> AI Narrative Summary</li>
              <li className="feature-item"><Check size={16} className="text-success-green feature-icon" /> Hydration Scale</li>
              <li className="feature-item"><Check size={16} className="text-success-green feature-icon" /> Lifestyle Trend Analysis</li>
              <li className="feature-item"><Check size={16} className="text-success-green feature-icon" /> Shareable PDF Journal</li>
              <li className="feature-item locked"><Lock size={14} className="feature-icon" /> Raw Spectral Data</li>
            </ul>

            <Button className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200">Upgrade to Guardian</Button>
          </div>

          {/* TIER 2: ELITE */}
          <div className="tier-card">
            <div className="tier-icon-wrap tier-icon-elite">
              <Activity size={24} />
            </div>
            <h3 className="tier-name">Elite</h3>
            <div className="tier-price">$29 <span>/ month</span></div>

            <div className="tier-report-badge" style={{ background: '#fef3c7', color: 'var(--gold)' }}>
              <Activity size={12} /> Format: Clinical Precision
            </div>

            <ul className="feature-list">
              <li className="feature-item"><Check size={16} className="text-success-green feature-icon" /> <strong>All Guardian Features</strong></li>
              <li className="feature-item"><Check size={16} className="text-success-green feature-icon" /> Raw NIR Spectral Data</li>
              <li className="feature-item"><Check size={16} className="text-success-green feature-icon" /> Metabolic Marker Ledger</li>
              <li className="feature-item"><Check size={16} className="text-success-green feature-icon" /> Soulbound Health SBT</li>
              <li className="feature-item"><Check size={16} className="text-success-green feature-icon" /> Direct Vet Dashboard Link</li>
              <li className="feature-item"><Check size={16} className="text-success-green feature-icon" /> Priority AI Ingestion</li>
            </ul>

            <Button variant="outline" className="w-full h-12 rounded-xl border-amber-200 hover:bg-amber-50">Upgrade to Elite</Button>
          </div>
        </div>

        <div className="arch-section">
          <div className="arch-grid">
            <div>
              <Badge variant="outline" className="mb-4 border-gold text-gold uppercase tracking-widest font-mono text-[10px]">Technical Protocol</Badge>
              <h2 className="text-3xl font-bold mb-6">The Invisible Chain Architecture</h2>
              <p className="text-slate-500 mb-8 leading-relaxed">
                We believe a dog walker should never have to manage a wallet. Our bridge layer handles the transition between fiat rails and on-chain health provenance automatically.
              </p>
              
              <div className="space-y-4">
                <div className="stack-item">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">01</div>
                    <h4 className="font-bold text-sm uppercase tracking-wide">Web2 Experience</h4>
                  </div>
                  <p className="text-xs text-slate-500 pl-12">User pays via Stripe/Apple Pay. The app serves the ScooperInsight dashboard with low-latency Redis caching.</p>
                </div>
                
                <div className="stack-item">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center font-bold text-xs">02</div>
                    <h4 className="font-bold text-sm uppercase tracking-wide">The Bridge</h4>
                  </div>
                  <p className="text-xs text-slate-500 pl-12">Silently creates an embedded EOA wallet. Suffixes scan data with SHA-256 hashes and sponsors gas via Paymasters.</p>
                </div>

                <div className="stack-item">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center font-bold text-xs">03</div>
                    <h4 className="font-bold text-sm uppercase tracking-wide">Web3 Provenance</h4>
                  </div>
                  <p className="text-xs text-slate-500 pl-12">Health data is anchored to a Soulbound Token (SBT). Hardware ownership is verified via ERC-721 credentials on Base.</p>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square bg-slate-50 rounded-full flex items-center justify-center border-2 border-dashed border-slate-200">
                <div className="text-center p-12">
                   <ShieldCheck size={80} className="mx-auto text-gold mb-6 opacity-20" />
                   <p className="font-mono text-[10px] text-slate-400 uppercase tracking-widest leading-loose">
                     NIR_SCAN_HASH: 0x4a...f29<br />
                     SBT_CREDENTIAL: VALID<br />
                     PAYMASTER_STATUS: ACTIVE<br />
                     NETWORK: BASE_MAINNET
                   </p>
                </div>
              </div>
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl animate-pulse"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl animate-pulse [animation-delay:1s]"></div>
            </div>
          </div>
        </div>

        <footer className="mt-20 pt-8 border-t border-slate-200 flex justify-between items-center text-[10px] uppercase tracking-widest text-slate-400">
          <p>© 2025 EVURO INC · INTERNAL SPEC TX-002</p>
          <div className="flex gap-6">
            <Link href="/" className="hover:text-gold transition-colors font-bold text-[8px] uppercase tracking-widest text-[#39FF14]">Design by Maximuseneca</Link>
            <Link href="/" className="hover:text-gold transition-colors">Return home</Link>
            <Link href="/science" className="hover:text-gold transition-colors">Sensor Science</Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
