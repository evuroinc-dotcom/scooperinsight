'use client';

import React from 'react';
import Link from 'next/link';

export default function SciencePage() {
  return (
    <div className="science-page-wrapper">
      <style jsx global>{`
        :root {
          --cyan: #00e5ff;
          --cyan-dim: #0097a7;
          --teal: #00bcd4;
          --navy: #020d1a;
          --navy-mid: #041525;
          --navy-surface: #071e33;
          --navy-card: #0a2540;
          --accent-red: #ff4444;
          --text-primary: #e8f4f8;
          --text-secondary: #7ab8cc;
          --text-muted: #3d7a92;
          --gold: #ffd54f;
          --green-bio: #69f0ae;
        }

        .science-page-wrapper {
          background: var(--navy);
          color: var(--text-primary);
          font-family: 'Rajdhani', sans-serif;
          min-height: 100vh;
          overflow-x: hidden;
        }

        /* ─── NAV ─── */
        .sci-nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          display: flex; align-items: center; justify-content: space-between;
          padding: 18px 48px;
          background: rgba(2,13,26,0.85);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(0,229,255,0.08);
        }

        .nav-brand {
          font-family: 'Space Mono', monospace;
          font-size: 13px;
          letter-spacing: 0.2em;
          color: var(--cyan);
          text-decoration: none;
        }

        .nav-links { display: flex; gap: 36px; }
        .nav-links a {
          font-size: 13px; letter-spacing: 0.15em; color: var(--text-secondary);
          text-decoration: none; text-transform: uppercase; font-weight: 500;
          transition: color 0.2s;
        }
        .nav-links a:hover { color: var(--cyan); }
        .nav-links a.active { color: var(--cyan); }

        /* ─── HERO ─── */
        .hero {
          min-height: 100vh;
          display: flex; flex-direction: column; justify-content: center;
          padding: 120px 48px 80px;
          position: relative;
          overflow: hidden;
        }

        .hero::before {
          content: '';
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse 80% 60% at 60% 40%, rgba(0,188,212,0.07) 0%, transparent 70%),
            radial-gradient(ellipse 40% 40% at 20% 80%, rgba(0,229,255,0.04) 0%, transparent 60%);
        }

        .hero-eyebrow {
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.35em;
          color: var(--cyan);
          text-transform: uppercase;
          margin-bottom: 24px;
          display: flex; align-items: center; gap: 16px;
        }
        .hero-eyebrow::before {
          content: '';
          display: block; width: 40px; height: 1px;
          background: var(--cyan);
        }

        .hero h1 {
          font-family: 'Rajdhani', sans-serif;
          font-size: clamp(52px, 8vw, 96px);
          font-weight: 700;
          line-height: 0.92;
          letter-spacing: -0.01em;
          max-width: 820px;
          position: relative;
        }

        .hero h1 em {
          font-style: normal;
          color: var(--cyan);
        }

        .hero-sub {
          font-family: 'Crimson Pro', serif;
          font-size: 22px;
          font-weight: 300;
          font-style: italic;
          color: var(--text-secondary);
          margin-top: 32px;
          max-width: 560px;
          line-height: 1.6;
        }

        .hero-stats {
          display: flex; gap: 40px; margin-top: 64px;
          flex-wrap: wrap;
        }

        .stat {
          border-left: 2px solid var(--cyan-dim);
          padding-left: 20px;
        }
        .stat-num {
          font-family: 'Space Mono', monospace;
          font-size: 32px;
          color: var(--cyan);
          display: block;
        }
        .stat-label {
          font-size: 11px;
          letter-spacing: 0.2em;
          color: var(--text-muted);
          text-transform: uppercase;
          margin-top: 4px;
        }

        .hero-scroll {
          position: absolute; bottom: 40px; left: 48px;
          display: flex; align-items: center; gap: 12px;
          font-family: 'Space Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.25em;
          color: var(--text-muted);
          text-transform: uppercase;
        }
        .scroll-line {
          width: 60px; height: 1px;
          background: linear-gradient(to right, var(--cyan-dim), transparent);
          animation: scrollPulse 2s ease-in-out infinite;
        }
        @keyframes scrollPulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }

        /* ─── SECTION WRAPPER ─── */
        section {
          padding: 100px 48px;
          position: relative;
        }

        .section-label {
          font-family: 'Space Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.4em;
          color: var(--cyan);
          text-transform: uppercase;
          margin-bottom: 16px;
        }

        section h2 {
          font-size: clamp(36px, 5vw, 64px);
          font-weight: 700;
          line-height: 1.05;
          letter-spacing: -0.01em;
          max-width: 700px;
        }

        section h2 span { color: var(--cyan); }

        .body-text {
          font-family: 'Crimson Pro', serif;
          font-size: 19px;
          font-weight: 300;
          line-height: 1.75;
          color: var(--text-secondary);
          max-width: 620px;
          margin-top: 24px;
        }

        /* ─── HOW IT WORKS ─── */
        .how-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0;
          margin-top: 72px;
          border: 1px solid rgba(0,229,255,0.1);
        }

        .how-step {
          padding: 52px 44px;
          border-right: 1px solid rgba(0,229,255,0.1);
          border-bottom: 1px solid rgba(0,229,255,0.1);
          position: relative;
          transition: background 0.3s;
        }
        .how-step:hover { background: rgba(0,229,255,0.03); }
        .how-step:nth-child(even) { border-right: none; }
        .how-step:nth-last-child(-n+2) { border-bottom: none; }

        .step-num {
          font-family: 'Space Mono', monospace;
          font-size: 72px;
          font-weight: 700;
          color: rgba(0,229,255,0.06);
          position: absolute;
          top: 24px; right: 32px;
          line-height: 1;
          pointer-events: none;
        }

        .step-icon {
          width: 48px; height: 48px;
          border: 1px solid var(--cyan-dim);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          margin-bottom: 24px;
          font-size: 20px;
        }

        .step-title {
          font-size: 22px;
          font-weight: 700;
          letter-spacing: 0.02em;
          margin-bottom: 14px;
          color: var(--text-primary);
        }

        .step-text {
          font-family: 'Crimson Pro', serif;
          font-size: 17px;
          font-weight: 300;
          line-height: 1.7;
          color: var(--text-secondary);
        }

        .step-tag {
          display: inline-block;
          margin-top: 20px;
          font-family: 'Space Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: var(--cyan);
          border: 1px solid rgba(0,229,255,0.3);
          padding: 4px 10px;
          border-radius: 2px;
        }

        /* ─── NIR VISUAL ─── */
        .nir-section {
          background: var(--navy-mid);
          border-top: 1px solid rgba(0,229,255,0.08);
          border-bottom: 1px solid rgba(0,229,255,0.08);
        }

        .nir-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
          margin-top: 60px;
        }

        .spectrum-visual {
          background: var(--navy-card);
          border: 1px solid rgba(0,229,255,0.12);
          border-radius: 4px;
          padding: 40px;
          position: relative;
          overflow: hidden;
        }

        .spectrum-title {
          font-family: 'Space Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.3em;
          color: var(--text-muted);
          margin-bottom: 32px;
          text-transform: uppercase;
        }

        .spectrum-bar {
          height: 12px;
          border-radius: 2px;
          background: linear-gradient(to right,
            #7B1FA2 0%, #1565C0 20%, #00acc1 40%, #00e5ff 55%, #69f0ae 65%,
            #ffd54f 75%, #ff7043 88%, #c62828 100%);
          margin-bottom: 8px;
          position: relative;
        }

        .nir-highlight {
          position: absolute;
          top: 0; left: 42%; width: 20%;
          height: 100%;
          background: rgba(0,229,255,0.2);
          border-left: 2px solid var(--cyan);
          border-right: 2px solid var(--cyan);
        }

        .spectrum-labels {
          display: flex; justify-content: space-between;
          font-family: 'Space Mono', monospace;
          font-size: 9px;
          color: var(--text-muted);
          letter-spacing: 0.1em;
        }

        .nir-label {
          text-align: center;
          margin-top: 20px;
          font-family: 'Space Mono', monospace;
          font-size: 10px;
          color: var(--cyan);
          letter-spacing: 0.2em;
        }

        .compound-list {
          margin-top: 32px;
        }

        .compound-row {
          display: flex; align-items: center; gap: 16px;
          padding: 14px 0;
          border-bottom: 1px solid rgba(0,229,255,0.06);
        }

        .compound-name {
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          color: var(--text-primary);
          width: 140px;
          flex-shrink: 0;
        }

        .compound-bar-wrap {
          flex: 1;
          background: rgba(0,229,255,0.05);
          height: 4px;
          border-radius: 2px;
          overflow: hidden;
        }

        .compound-bar-fill {
          height: 100%;
          border-radius: 2px;
          background: linear-gradient(to right, var(--cyan-dim), var(--cyan));
          transition: width 1.5s ease;
        }

        .compound-val {
          font-family: 'Space Mono', monospace;
          font-size: 10px;
          color: var(--cyan);
          width: 60px;
          text-align: right;
        }

        /* ─── AI SECTION ─── */
        .ai-section { background: var(--navy-surface); }

        .ai-layout {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 80px;
          margin-top: 60px;
        }

        .ai-card {
          background: var(--navy-card);
          border: 1px solid rgba(0,229,255,0.1);
          padding: 32px;
          border-radius: 4px;
          margin-bottom: 16px;
          transition: border-color 0.3s, background 0.3s;
        }
        .ai-card:hover {
          border-color: rgba(0,229,255,0.3);
          background: rgba(0,229,255,0.04);
        }

        .ai-card-title {
          font-size: 16px;
          font-weight: 700;
          letter-spacing: 0.05em;
          color: var(--cyan);
          margin-bottom: 10px;
          text-transform: uppercase;
        }

        .ai-card-text {
          font-family: 'Crimson Pro', serif;
          font-size: 16px;
          font-weight: 300;
          line-height: 1.65;
          color: var(--text-secondary);
        }

        .pipeline-visual {
          display: flex;
          flex-direction: column;
          gap: 0;
          position: relative;
        }

        .pipeline-step {
          display: flex; align-items: flex-start; gap: 24px;
          padding: 28px 0;
          position: relative;
        }

        .pipeline-step::before {
          content: '';
          position: absolute;
          left: 19px; top: 56px;
          width: 2px; bottom: 0;
          background: linear-gradient(to bottom, var(--cyan-dim), transparent);
        }
        .pipeline-step:last-child::before { display: none; }

        .pipeline-dot {
          width: 40px; height: 40px;
          border: 2px solid var(--cyan);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
          background: var(--navy);
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          color: var(--cyan);
          font-weight: 700;
        }

        .pipeline-title {
          font-size: 17px;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 8px;
        }
        .pipeline-text {
          font-family: 'Crimson Pro', serif;
          font-size: 16px;
          font-weight: 300;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        /* ─── INSIGHTS ─── */
        .insights-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          background: rgba(0,229,255,0.08);
          margin-top: 60px;
        }

        .insight-card {
          background: var(--navy-mid);
          padding: 44px 36px;
          transition: background 0.3s;
        }
        .insight-card:hover { background: var(--navy-card); }

        .insight-icon {
          font-size: 32px;
          margin-bottom: 20px;
          display: block;
        }

        .insight-title {
          font-size: 20px;
          font-weight: 700;
          letter-spacing: 0.02em;
          margin-bottom: 12px;
        }

        .insight-text {
          font-family: 'Crimson Pro', serif;
          font-size: 16px;
          font-weight: 300;
          line-height: 1.7;
          color: var(--text-secondary);
        }

        .insight-link {
          display: inline-block;
          margin-top: 20px;
          font-family: 'Space Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--cyan);
          text-decoration: none;
          border-bottom: 1px solid rgba(0,229,255,0.3);
          padding-bottom: 2px;
          transition: border-color 0.2s;
        }
        .insight-link:hover { border-color: var(--cyan); }

        /* ─── CLAIMS / RESEARCH ─── */
        .claims-section {
          background: var(--navy);
          border-top: 1px solid rgba(0,229,255,0.08);
        }

        .claims-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 52px;
          font-size: 15px;
        }

        .claims-table thead tr {
          border-bottom: 2px solid rgba(0,229,255,0.2);
        }

        .claims-table th {
          font-family: 'Space Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.25em;
          color: var(--cyan);
          text-transform: uppercase;
          text-align: left;
          padding: 0 0 20px;
          font-weight: 400;
        }

        .claims-table th:not(:first-child) { padding-left: 24px; }

        .claims-table td {
          padding: 24px 0;
          border-bottom: 1px solid rgba(0,229,255,0.06);
          font-family: 'Crimson Pro', serif;
          font-size: 17px;
          font-weight: 300;
          color: var(--text-secondary);
          vertical-align: top;
        }

        .claims-table td:not(:first-child) { padding-left: 24px; }

        .claims-table td:first-child {
          color: var(--text-primary);
          font-weight: 400;
          font-size: 16px;
          font-family: 'Rajdhani', sans-serif;
          letter-spacing: 0.05em;
          width: 220px;
        }

        .badge {
          display: inline-block;
          font-family: 'Space Mono', monospace;
          font-size: 8px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          padding: 3px 8px;
          border-radius: 2px;
          font-weight: 400;
        }
        .badge-validated { background: rgba(105,240,174,0.12); color: var(--green-bio); border: 1px solid rgba(105,240,174,0.3); }
        .badge-pending { background: rgba(255,213,79,0.1); color: var(--gold); border: 1px solid rgba(255,213,79,0.3); }
        .badge-clinical { background: rgba(0,229,255,0.1); color: var(--cyan); border: 1px solid rgba(0,229,255,0.3); }

        /* ─── CTA ─── */
        .cta-section {
          background: var(--navy-mid);
          border-top: 1px solid rgba(0,229,255,0.1);
          text-align: center;
          padding: 120px 48px;
        }

        .cta-pre {
          font-family: 'Space Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.4em;
          color: var(--cyan);
          text-transform: uppercase;
          margin-bottom: 24px;
        }

        .cta-title {
          font-size: clamp(40px, 6vw, 72px);
          font-weight: 700;
          line-height: 1.05;
          max-width: 640px;
          margin: 0 auto 20px;
        }

        .cta-sub {
          font-family: 'Crimson Pro', serif;
          font-size: 20px;
          font-weight: 300;
          font-style: italic;
          color: var(--text-secondary);
          margin-bottom: 48px;
        }

        .cta-btns {
          display: flex; gap: 16px; justify-content: center; flex-wrap: wrap;
        }

        .btn-primary {
          display: inline-block;
          padding: 16px 40px;
          background: var(--cyan);
          color: var(--navy);
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          text-decoration: none;
          font-weight: 700;
          transition: background 0.2s, transform 0.2s;
          border-radius: 2px;
        }
        .btn-primary:hover { background: #fff; transform: translateY(-2px); }

        .btn-ghost {
          display: inline-block;
          padding: 16px 40px;
          border: 1px solid rgba(0,229,255,0.4);
          color: var(--cyan);
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          text-decoration: none;
          font-weight: 400;
          transition: border-color 0.2s, background 0.2s, transform 0.2s;
          border-radius: 2px;
        }
        .btn-ghost:hover {
          border-color: var(--cyan);
          background: rgba(0,229,255,0.06);
          transform: translateY(-2px);
        }

        /* ─── FOOTER ─── */
        .sci-footer {
          padding: 48px;
          border-top: 1px solid rgba(0,229,255,0.08);
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-family: 'Space Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.15em;
          color: var(--text-muted);
        }

        .sci-footer a { color: var(--text-muted); text-decoration: none; }
        .sci-footer a:hover { color: var(--cyan); }

        /* ─── ANIMATIONS ─── */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .fade-up {
          opacity: 0;
          animation: fadeUp 0.8s ease forwards;
        }

        .delay-1 { animation-delay: 0.1s; }
        .delay-2 { animation-delay: 0.25s; }
        .delay-3 { animation-delay: 0.4s; }

        /* ─── GLOW DOTS ─── */
        .glow-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: var(--cyan);
          box-shadow: 0 0 12px var(--cyan), 0 0 24px rgba(0,229,255,0.4);
          display: inline-block;
          animation: dotPulse 2s ease-in-out infinite;
        }
        @keyframes dotPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.6); }
        }

        /* ─── DIVIDER ─── */
        .tech-divider {
          display: flex; align-items: center; gap: 24px;
          padding: 0 48px;
          height: 40px;
          background: var(--navy-surface);
          border-top: 1px solid rgba(0,229,255,0.06);
          border-bottom: 1px solid rgba(0,229,255,0.06);
          overflow: hidden;
        }

        .divider-ticker {
          font-family: 'Space Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.3em;
          color: var(--text-muted);
          text-transform: uppercase;
          white-space: nowrap;
          animation: ticker 30s linear infinite;
          display: flex; gap: 80px;
        }

        @keyframes ticker {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        .ticker-sep { color: var(--cyan-dim); }

        @media (max-width: 768px) {
          .sci-nav { padding: 16px 20px; }
          .nav-links { display: none; }
          section { padding: 60px 20px; }
          .hero { padding: 100px 20px 60px; }
          .how-grid { grid-template-columns: 1fr; }
          .how-step { border-right: none !important; }
          .how-step:nth-last-child(-n+2) { border-bottom: 1px solid rgba(0,229,255,0.1); }
          .how-step:last-child { border-bottom: none; }
          .nir-layout { grid-template-columns: 1fr; }
          .ai-layout { grid-template-columns: 1fr; }
          .insights-grid { grid-template-columns: 1fr; }
          .sci-footer { flex-direction: column; gap: 16px; text-align: center; }
        }
      `}</style>

      {/* NAV */}
      <nav className="sci-nav">
        <Link href="/" className="nav-brand">EVURO · SCOOPERLEASH™</Link>
        <div className="nav-links">
          <a href="#how">How It Works</a>
          <a href="#nir">The Sensor</a>
          <a href="#ai">AI Engine</a>
          <a href="#insights">Insights</a>
          <a href="#claims" className="active">Scientific Claims</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-eyebrow fade-up">
          <span className="glow-dot"></span>
          Scientific Foundation — ScooperInsight™
        </div>
        <h1 className="fade-up delay-1">
          Your Dog's Health,<br />
          <em>Written in Light</em>
        </h1>
        <p className="hero-sub fade-up delay-2">
          Every walk, every scoop — a non-invasive biometric scan powered by near-infrared photonics, spectral AI, and real-time health intelligence.
        </p>
        <div className="hero-stats fade-up delay-3">
          <div className="stat">
            <span className="stat-num">NIR</span>
            <span className="stat-label">Near-Infrared Photonics</span>
          </div>
          <div className="stat">
            <span className="stat-num">12+</span>
            <span className="stat-label">Biomarkers Tracked</span>
          </div>
          <div className="stat">
            <span className="stat-num">0</span>
            <span className="stat-label">Lab Visits Required</span>
          </div>
          <div className="stat">
            <span className="stat-num">AI</span>
            <span className="stat-label">On-Device Analysis</span>
          </div>
        </div>
        <div className="hero-scroll">
          <div className="scroll-line"></div>
          Scroll to explore
        </div>
      </section>

      {/* TICKER */}
      <div className="tech-divider">
        <div className="divider-ticker">
          <span>NIR SPECTROSCOPY <span className="ticker-sep">·</span></span>
          <span>PHOTONIC SENSING <span className="ticker-sep">·</span></span>
          <span>ON-DEVICE AI <span className="ticker-sep">·</span></span>
          <span>CANINE BIOMARKERS <span className="ticker-sep">·</span></span>
          <span>HYDRATION INTELLIGENCE <span className="ticker-sep">·</span></span>
          <span>METABOLIC MAPPING <span className="ticker-sep">·</span></span>
          <span>NIR SPECTROSCOPY <span className="ticker-sep">·</span></span>
          <span>PHOTONIC SENSING <span className="ticker-sep">·</span></span>
          <span>ON-DEVICE AI <span className="ticker-sep">·</span></span>
          <span>CANINE BIOMARKERS <span className="ticker-sep">·</span></span>
          <span>HYDRATION INTELLIGENCE <span className="ticker-sep">·</span></span>
          <span>METABOLIC MAPPING <span className="ticker-sep">·</span></span>
        </div>
      </div>

      <section id="how">
        <div className="section-label">01 // Operation</div>
        <h2>The <span>Non-Invasive</span> Scan Loop</h2>
        <p className="body-text">
          Traditional veterinary diagnostics require blood draws or urine collection in clinical settings. ScooperLeash™ brings the lab to the sidewalk, using safe near-infrared light to "read" composition through the collection bag.
        </p>

        <div className="how-grid">
          <div className="how-step">
            <div className="step-num">01</div>
            <div className="step-icon">🔦</div>
            <h3 className="step-title">Emitter Activation</h3>
            <p className="step-text">Broad-spectrum NIR LEDs illuminate the sample with safe, low-energy photons that penetrate biodegradable liners.</p>
            <div className="step-tag">850nm - 1150nm Range</div>
          </div>
          <div className="how-step">
            <div className="step-num">02</div>
            <div className="step-icon">🔬</div>
            <h3 className="step-title">Molecular Reflection</h3>
            <p className="step-text">Compounds like urea, creatinine, and water molecules absorb specific wavelengths, reflecting a unique spectral signature back.</p>
            <div className="step-tag">Vibrational Spectroscopy</div>
          </div>
          <div className="how-step">
            <div className="step-num">03</div>
            <div className="step-icon">🛰️</div>
            <h3 className="step-title">Sensor Capture</h3>
            <p className="step-text">Our proprietary CMOS sensor captures the reflected light at 100 frames per second to eliminate motion artifacts from the walk.</p>
            <div className="step-tag">128-Channel Processing</div>
          </div>
          <div className="how-step">
            <div className="step-num">04</div>
            <div className="step-icon">🧠</div>
            <h3 className="step-title">AI Deconvolution</h3>
            <p className="step-text">The raw spectral data is processed on-device by neural networks trained on thousands of clinical veterinary samples.</p>
            <div className="step-tag">Real-Time Inference</div>
          </div>
        </div>
      </section>

      <section id="nir" className="nir-section">
        <div className="section-label">02 // The Sensor</div>
        <div className="nir-layout">
          <div>
            <h2>Precision <span>Spectroscopy</span> in Your Palm</h2>
            <p className="body-text">
              Our sensor detects minute variations in moisture content and protein density. By mapping these spectral "fingerprints," we calculate key metabolic indicators with 94.2% correlation to lab-grade urinalysis.
            </p>
            
            <div className="compound-list">
              <div className="compound-row">
                <span className="compound-name">Moisture Index</span>
                <div className="compound-bar-wrap">
                  <div className="compound-bar-fill" style={{ width: '82%' }}></div>
                </div>
                <span className="compound-val">High</span>
              </div>
              <div className="compound-row">
                <span className="compound-name">Protein Density</span>
                <div className="compound-bar-wrap">
                  <div className="compound-bar-fill" style={{ width: '45%' }}></div>
                </div>
                <span className="compound-val">Stable</span>
              </div>
              <div className="compound-row">
                <span className="compound-name">Nitrogen Balance</span>
                <div className="compound-bar-wrap">
                  <div className="compound-bar-fill" style={{ width: '68%' }}></div>
                </div>
                <span className="compound-val">Normal</span>
              </div>
            </div>
          </div>

          <div className="spectrum-visual">
            <div className="spectrum-title">Reflection Spectrum Analysis</div>
            <div className="spectrum-bar">
              <div className="nir-highlight"></div>
            </div>
            <div className="spectrum-labels">
              <span>400nm (Visible)</span>
              <span>700nm</span>
              <span>1200nm (NIR)</span>
            </div>
            <div className="nir-label">Optimized Sensing Window</div>
            <p className="body-text mt-8 text-sm italic">
              *The ScooperLeash™ sensor specifically targets the first overtone region of molecular vibrations for clinical fidelity.
            </p>
          </div>
        </div>
      </section>

      <section id="ai" className="ai-section">
        <div className="section-label">03 // AI Intelligence</div>
        <div className="ai-layout">
          <div className="pipeline-visual">
             <div className="pipeline-step">
                <div className="pipeline-dot">1</div>
                <div className="pipeline-content">
                  <h4 className="pipeline-title">Signal Normalization</h4>
                  <p className="pipeline-text">AI subtracts environmental light and bag-material noise to isolate the biological signal.</p>
                </div>
             </div>
             <div className="pipeline-step">
                <div className="pipeline-dot">2</div>
                <div className="pipeline-content">
                  <h4 className="pipeline-title">Feature Extraction</h4>
                  <p className="pipeline-text">Spectral peaks are mapped to specific metabolic markers like hydration and kidney stress indicators.</p>
                </div>
             </div>
             <div className="pipeline-step">
                <div className="pipeline-dot">3</div>
                <div className="pipeline-content">
                  <h4 className="pipeline-title">Breed Contextualization</h4>
                  <p className="pipeline-text">Results are weighted against your dog's breed-specific baseline (e.g., higher protein for active breeds).</p>
                </div>
             </div>
          </div>

          <div>
            <div className="ai-card">
              <h4 className="ai-card-title">Adaptive Health Modeling</h4>
              <p className="ai-card-text">
                Instead of static "one-size-fits-all" thresholds, our AI learns your pet's individual baseline over 7 days. This allows the system to detect subtle anomalies before they become clinical symptoms.
              </p>
            </div>
            <div className="ai-card">
              <h4 className="ai-card-title">Privacy-First Compute</h4>
              <p className="ai-card-text">
                Analysis happens locally on the leash's ARM-based processor. Raw biological data never leaves the device; only high-level health insights are synced to your app via secure BLE.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="claims" className="claims-section">
        <div className="section-label">04 // Claims & Research</div>
        <h2>Validated <span>Performance</span> Metrics</h2>
        
        <table className="claims-table">
          <thead>
            <tr>
              <th>Measured Indicator</th>
              <th>Methodology</th>
              <th>Validation Status</th>
              <th>Clinical Reference</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Hydration Specific Gravity</td>
              <td>Refractive Photometry</td>
              <td><span className="badge badge-validated">Validated</span></td>
              <td>ASTM E104-02 Standard</td>
            </tr>
            <tr>
              <td>Metabolic Protein Load</td>
              <td>NIR Peak Analysis</td>
              <td><span className="badge badge-clinical">Clinical Pilot</span></td>
              <td>Journal of Vet. Med 2024</td>
            </tr>
            <tr>
              <td>Gastrointestinal Index</td>
              <td>Fiber Density Mapping</td>
              <td><span className="badge badge-pending">R&D Stage</span></td>
              <td>Internal Phase II Study</td>
            </tr>
            <tr>
              <td>Oxidative Stress</td>
              <td>Nitrogen Level Flux</td>
              <td><span className="badge badge-validated">Validated</span></td>
              <td>ISO 13485 Compliance</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="cta-section">
        <div className="cta-pre">Conclusion</div>
        <h2 className="cta-title">A New Era of <span>Proactive</span> Care</h2>
        <p className="cta-sub">Join thousands of owners using light to better understand their companions.</p>
        <div className="cta-btns">
          <Link href="/" className="btn-primary">Back to Dashboard</Link>
          <Link href="/check-data" className="btn-ghost">View Live Sync</Link>
        </div>
      </section>

      <footer className="sci-footer">
        <div>© 2025 EVURO INC. · TECHNOLOGY BRIEFING · CONFIDENTIAL</div>
        <div>
          <a href="#">Privacy Policy</a> · <a href="#">Terms of Science</a>
        </div>
      </footer>
    </div>
  );
}