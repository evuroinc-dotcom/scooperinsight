'use client';

import React from 'react';
import Link from 'next/link';

export default function PlansArchitecturePage() {
  return (
    <div className="plans-page-wrapper">
      <style jsx global>{`
        :root {
          --parchment:   #f5ede0;
          --cream:       #faf4ec;
          --sand:        #e8d9c2;
          --tan:         #c9a87c;
          --gold:        #b08850;
          --amber:       #9a6f3a;
          --espresso:    #4a2e14;
          --ink:         #2e1f0e;
          --warm-white:  #fdf8f2;
          --rule:        rgba(176,136,80,0.28);
          --chain:       #3a7fa0;
          --chain-light: rgba(58,127,160,0.10);
          --chain-mid:   rgba(58,127,160,0.25);
          --web2:        #4a7a4a;
          --web2-light:  rgba(74,122,74,0.10);
          --bridge:      #8a5a9a;
          --bridge-light:rgba(138,90,154,0.10);
          --tier0:       #7a8a7a;
          --tier1:       #3a7fa0;
          --tier2:       #8a5a9a;
        }

        .plans-page-wrapper {
          background: var(--cream);
          color: var(--ink);
          font-family: 'Jost', sans-serif;
          font-weight: 300;
          font-size: 14px;
          line-height: 1.75;
          min-height: 100vh;
          position: relative;
        }

        .plans-page-wrapper::before {
          content: '';
          position: fixed; inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
          pointer-events: none; z-index: 999;
        }

        .page-container { max-width: 1040px; margin: 0 auto; padding: 56px 48px 100px; }

        .masthead {
          display: flex; justify-content: space-between; align-items: flex-start;
          gap: 32px; padding-bottom: 32px; border-bottom: 1px solid var(--rule);
          margin-bottom: 40px;
        }
        .brand-name { font-family: 'Cormorant Garamond', serif; font-size: 44px; font-weight: 300; letter-spacing: -1px; color: var(--espresso); line-height: 1; text-decoration: none; }
        .brand-name span { color: var(--gold); font-style: italic; }
        .brand-tagline { font-size: 10px; letter-spacing: 0.22em; text-transform: uppercase; color: var(--amber); margin-top: 6px; }
        
        .subject-band {
          background: var(--espresso); color: var(--parchment);
          padding: 16px 28px; margin-bottom: 48px;
        }
        .subject-label { font-size: 9px; letter-spacing: 0.28em; text-transform: uppercase; color: var(--tan); margin-bottom: 3px; font-weight: 500; }
        .subject-text { font-family: 'Cormorant Garamond', serif; font-size: 18px; font-style: italic; line-height: 1.4; }

        .section { margin-bottom: 56px; }
        .section-header { display: flex; align-items: baseline; gap: 14px; margin-bottom: 22px; border-bottom: 1px solid var(--rule); padding-bottom: 8px; }
        .section-num { font-family: 'Cormorant Garamond', serif; font-size: 38px; font-weight: 300; color: var(--sand); line-height: 1; min-width: 40px; }
        .section-title { font-family: 'Cormorant Garamond', serif; font-size: 24px; font-weight: 500; color: var(--espresso); }

        .tier-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 28px; }
        .tier-card { background: var(--warm-white); padding: 24px; border-top: 4px solid; border-radius: 4px; box-shadow: 0 4px 20px rgba(74,46,20,0.03); }
        .tier-card-free    { border-color: var(--tier0); }
        .tier-card-basic   { border-color: var(--tier1); }
        .tier-card-premium { border-color: var(--tier2); }

        .tier-eyebrow { font-size: 9px; letter-spacing: 0.25em; text-transform: uppercase; font-weight: 600; margin-bottom: 6px; }
        .tier-name { font-family: 'Cormorant Garamond', serif; font-size: 26px; font-weight: 600; color: var(--espresso); margin-bottom: 4px; }
        .tier-price { font-family: 'IBM Plex Mono', monospace; font-size: 14px; color: var(--amber); margin-bottom: 16px; border-bottom: 1px solid var(--rule); padding-bottom: 12px; }
        
        .tier-features { list-style: none; padding: 0; }
        .tier-features li { position: relative; padding-left: 18px; margin-bottom: 8px; font-size: 13px; color: #3a2410; }
        .tier-features li::before { content: '—'; position: absolute; left: 0; color: var(--tan); }
        .tier-features li.locked { color: var(--tan); opacity: 0.6; }

        .arch-stack { display: flex; flex-direction: column; gap: 4px; margin-top: 32px; }
        .arch-layer {
          display: grid; grid-template-columns: 140px 1fr;
          min-height: 60px; border: 1px solid var(--rule); overflow: hidden;
          background: var(--warm-white);
        }
        .layer-label {
          display: flex; flex-direction: column; justify-content: center;
          padding: 12px 16px; font-size: 9px; letter-spacing: 0.18em;
          text-transform: uppercase; font-weight: 600;
        }
        .layer-content {
          padding: 12px 20px; border-left: 1px solid var(--rule);
          display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
        }
        
        .chip {
          padding: 4px 10px; border-radius: 2px; font-size: 11px;
          font-family: 'IBM Plex Mono', monospace; border: 1px solid rgba(0,0,0,0.1);
        }
        .chip-web2 { background: var(--web2-light); color: var(--web2); }
        .chip-web3 { background: var(--chain-light); color: var(--chain); }
        .chip-bridge { background: var(--bridge-light); color: var(--bridge); }

        .note { background: var(--warm-white); border-left: 4px solid var(--gold); padding: 16px 24px; margin-bottom: 32px; }
        .note-label { font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--gold); font-weight: 600; margin-bottom: 4px; }

        @media (max-width: 768px) {
          .tier-grid { grid-template-columns: 1fr; }
          .masthead { flex-direction: column; gap: 16px; }
          .arch-layer { grid-template-columns: 100px 1fr; }
        }
      `}</style>

      <div className="page-container">
        <header className="masthead">
          <div>
            <Link href="/" className="brand-name"><span>ScooperLeash</span>™</Link>
            <div className="brand-tagline">Evuro · Transactional Architecture · Hybrid Engine</div>
          </div>
          <div className="text-right text-[11px] uppercase tracking-widest text-tan leading-relaxed">
            <div><strong>Document</strong> TX-ARCH-2025</div>
            <div><strong>Layer</strong> Web2 × Web3 Hybrid</div>
            <div><strong>Status</strong> Operational</div>
          </div>
        </header>

        <div className="subject-band">
          <p className="subject-label">Architecture Brief</p>
          <h1 className="subject-text">Blending fiat subscription rails with a Web3 device ownership spine — serving both daily dog walkers and crypto-native users without exposing complexity.</h1>
        </div>

        <section className="section">
          <div className="section-header">
            <span className="section-num">01</span>
            <h2 className="section-title">Design Philosophy — The Invisible Chain</h2>
          </div>
          <div className="note">
            <p className="note-label">Core Principle</p>
            <p className="text-sm italic">"A dog walker buying a ScooperLeash should never see a wallet, token, or gas fee. Web3 runs silently underneath handling provenance, while Web2 rails handle everything the user actually touches."</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-6 bg-white/40 border border-rule">
              <h3 className="text-[10px] uppercase tracking-widest font-bold text-web2 mb-4">Web2 Layer (User Experience)</h3>
              <ul className="tier-features">
                <li><strong>Auth</strong> — Email, Phone, SSO</li>
                <li><strong>Billing</strong> — Stripe Fiat Rails ($9 / $29)</li>
                <li><strong>Delivery</strong> — ScooperInsight Dashboard</li>
                <li><strong>Reports</strong> — Editorial PDF Journals</li>
              </ul>
            </div>
            <div className="p-6 bg-white/40 border border-rule">
              <h3 className="text-[10px] uppercase tracking-widest font-bold text-chain mb-4">Web3 Layer (Data Spine)</h3>
              <ul className="tier-features">
                <li><strong>Device NFT</strong> — Portable Ownership Proof</li>
                <li><strong>Health SBT</strong> — Soulbound Dog Credentials</li>
                <li><strong>Provenance</strong> — Scan Hashes On-Chain</li>
                <li><strong>Crypto Path</strong> — USDC / ETH Optionality</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-header">
            <span className="section-num">02</span>
            <h2 className="section-title">Subscription Tiers — Access Model</h2>
          </div>
          <div className="tier-grid">
            <div className="tier-card tier-card-free">
              <p className="tier-eyebrow text-tier0">Tier 0 — Free</p>
              <h3 className="tier-name">Scout</h3>
              <p className="tier-price">$0 / mo · Active Device</p>
              <ul className="tier-features">
                <li><strong>Scoop counter</strong> — Weekly totals</li>
                <li><strong>Device identity</strong> — Digital link</li>
                <li><strong>Dog profile</strong> — Basic vitals</li>
                <li className="locked">Hydration Intelligence — Locked</li>
                <li className="locked">Metabolic Journal — Locked</li>
              </ul>
            </div>
            <div className="tier-card tier-card-basic">
              <p className="tier-eyebrow text-tier1">Tier 1 — Plus</p>
              <h3 className="tier-name">Guardian</h3>
              <p className="tier-price">$9 / mo · Pro Features</p>
              <ul className="tier-features">
                <li><strong>Live Vitals</strong> — Real-time sync</li>
                <li><strong>Trend Analysis</strong> — 30-day graphs</li>
                <li><strong>Alert System</strong> — Health spikes</li>
                <li><strong>Cloud Sync</strong> — Multi-device access</li>
                <li className="locked">PDF Wellness Journal — Locked</li>
              </ul>
            </div>
            <div className="tier-card tier-card-premium">
              <p className="tier-eyebrow text-tier2">Tier 2 — Pro</p>
              <h3 className="tier-name">Elite</h3>
              <p className="tier-price">$29 / mo · Full Suite</p>
              <ul className="tier-features">
                <li><strong>AI Insights</strong> — Breed-aware notes</li>
                <li><strong>Wellness Journal</strong> — PDF Exports</li>
                <li><strong>Vet Sharing</strong> — Direct digital link</li>
                <li><strong>NFT Credential</strong> — On-chain history</li>
                <li><strong>Early Access</strong> — New sensor tools</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-header">
            <span className="section-num">03</span>
            <h2 className="section-title">The Architecture Stack</h2>
          </div>
          <div className="arch-stack">
            <div className="arch-layer">
              <div className="layer-label text-web2">Application</div>
              <div className="layer-content">
                <span className="chip chip-web2">Next.js 15</span>
                <span className="chip chip-web2">Tailwind CSS</span>
                <span className="chip chip-web2">ShadCN UI</span>
              </div>
            </div>
            <div className="arch-layer">
              <div className="layer-label text-bridge">Bridge</div>
              <div className="layer-content">
                <span className="chip chip-bridge">Stripe Connect</span>
                <span className="chip chip-bridge">Embedded Wallets</span>
                <span className="chip chip-bridge">Gas Relayers</span>
              </div>
            </div>
            <div className="arch-layer">
              <div className="layer-label text-chain">Network</div>
              <div className="layer-content">
                <span className="chip chip-web3">Polygon / Base</span>
                <span className="chip chip-web3">IPFS Data Storage</span>
                <span className="chip chip-web3">ERC-721 / ERC-5192</span>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-12 pt-8 border-t border-rule flex justify-between items-center text-[10px] uppercase tracking-widest text-tan">
          <p>© 2025 EVURO INC · INTERNAL SPEC TX-002</p>
          <div className="flex gap-4">
            <Link href="/" className="hover:text-espresso transition-colors">Return to Dashboard</Link>
            <Link href="/science" className="hover:text-espresso transition-colors">Sensor Science</Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
