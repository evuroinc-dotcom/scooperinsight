
'use client';
import React, { useState } from 'react';

export default function CheckDataPage() {

    const [tier, setTier] = useState<'essential' | 'premium'>('essential');

    const toggleTier = () => {
        setTier(prev => prev === 'essential' ? 'premium' : 'essential');
    };

    const isPremium = tier === 'premium';
    const hydraRingClass = isPremium ? "ring-fill level-good" : "ring-fill level-caution";
    const hydraRingStyle = { '--target-offset': isPremium ? 60 : 151 } as React.CSSProperties;
    const hydroStatusClass = isPremium ? "hydro-status" : "hydro-status caution";

    return (
        <div>
            <style jsx global>{`
              :root {
                --bg: #0d0f14;
                --surface: #141720;
                --surface2: #1c2030;
                --border: rgba(255,255,255,0.07);
                --orange: #f4651e;
                --orange-dim: rgba(244,101,30,0.15);
                --teal: #00d4c8;
                --teal-dim: rgba(0,212,200,0.12);
                --amber: #f5a623;
                --amber-dim: rgba(245,166,35,0.12);
                --red: #ff5e5e;
                --red-dim: rgba(255,94,94,0.12);
                --text: #f0f2f8;
                --muted: #7b8099;
                --font-display: 'Syne', sans-serif;
                --font-body: 'DM Sans', sans-serif;
                --font-mono: 'Space Mono', monospace;
              }

              .check-data-page-wrapper {
                background: var(--bg);
                color: var(--text);
                font-family: var(--font-body);
                min-height: 100vh;
                overflow-x: hidden;
              }

              .check-data-page-wrapper * { margin: 0; padding: 0; box-sizing: border-box; }


              /* ── HEADER ── */
              .check-data-page-wrapper .header {
                background: linear-gradient(160deg, #1a1f2e 0%, #0d0f14 100%);
                padding: 28px 24px 52px;
                position: relative;
                overflow: hidden;
              }
              .check-data-page-wrapper .header::before {
                content: '';
                position: absolute;
                top: -80px; left: -60px;
                width: 320px; height: 320px;
                background: radial-gradient(circle, rgba(244,101,30,0.18) 0%, transparent 70%);
                pointer-events: none;
              }
              .check-data-page-wrapper .header::after {
                content: '';
                position: absolute;
                bottom: -1px; left: 0; right: 0;
                height: 52px;
                background: var(--bg);
                border-radius: 52px 52px 0 0;
              }

              .check-data-page-wrapper .header-top {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 28px;
                position: relative;
                z-index: 1;
              }

              .check-data-page-wrapper .brand {
                font-family: var(--font-display);
                font-size: 14px;
                font-weight: 700;
                letter-spacing: 3px;
                text-transform: uppercase;
                color: var(--orange);
              }

              .check-data-page-wrapper .tier-badge {
                display: flex;
                align-items: center;
                gap: 7px;
                background: var(--surface2);
                border: 1px solid var(--border);
                border-radius: 20px;
                padding: 6px 14px;
                font-size: 12px;
                font-weight: 500;
                color: var(--muted);
                cursor: pointer;
                transition: all 0.2s;
              }
              .check-data-page-wrapper .tier-badge .dot {
                width: 7px; height: 7px;
                border-radius: 50%;
                background: var(--amber);
                box-shadow: 0 0 8px var(--amber);
              }
              .check-data-page-wrapper .tier-badge.premium .dot { background: var(--teal); box-shadow: 0 0 8px var(--teal); }
              .check-data-page-wrapper .tier-badge:hover { border-color: rgba(255,255,255,0.15); }

              .check-data-page-wrapper .pet-hero {
                position: relative; z-index: 1;
                display: flex;
                align-items: center;
                gap: 16px;
              }

              .check-data-page-wrapper .pet-avatar {
                width: 64px; height: 64px;
                border-radius: 50%;
                background: linear-gradient(135deg, #1e2535, #2a3048);
                border: 2px solid var(--orange);
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 28px;
                flex-shrink: 0;
                box-shadow: 0 0 24px rgba(244,101,30,0.3);
              }

              .check-data-page-wrapper .pet-name {
                font-family: var(--font-display);
                font-size: 28px;
                font-weight: 800;
                line-height: 1;
                margin-bottom: 5px;
              }

              .check-data-page-wrapper .pet-meta {
                font-size: 13px;
                color: var(--muted);
                font-weight: 300;
              }

              .check-data-page-wrapper .pet-meta span {
                color: var(--text);
                font-weight: 500;
              }

              /* ── HYDRATION SCORE HERO ── */
              .check-data-page-wrapper .main { padding: 0 16px 120px; margin-top: -20px; }

              .check-data-page-wrapper .hydro-hero {
                background: var(--surface);
                border: 1px solid var(--border);
                border-radius: 20px;
                padding: 28px 24px;
                margin-bottom: 16px;
                position: relative;
                overflow: hidden;
              }

              .check-data-page-wrapper .hydro-hero::before {
                content: '';
                position: absolute;
                top: 0; right: 0;
                width: 200px; height: 200px;
                background: radial-gradient(circle at top right, rgba(0,212,200,0.08) 0%, transparent 60%);
                pointer-events: none;
              }

              .check-data-page-wrapper .section-label {
                font-family: var(--font-mono);
                font-size: 10px;
                letter-spacing: 2.5px;
                text-transform: uppercase;
                color: var(--muted);
                margin-bottom: 18px;
                display: flex;
                align-items: center;
                gap: 8px;
              }
              .check-data-page-wrapper .section-label::before {
                content: '';
                width: 16px; height: 1px;
                background: var(--muted);
              }

              .check-data-page-wrapper .hydro-score-row {
                display: flex;
                align-items: center;
                gap: 24px;
              }

              /* ── HYDRA RING ── */
              .check-data-page-wrapper .hydra-ring-wrap {
                position: relative;
                width: 120px; height: 120px;
                flex-shrink: 0;
              }

              .check-data-page-wrapper .hydra-ring-svg {
                width: 120px; height: 120px;
                transform: rotate(-90deg);
              }

              .check-data-page-wrapper .ring-bg { fill: none; stroke: var(--surface2); stroke-width: 8; }
              .check-data-page-wrapper .ring-fill {
                fill: none;
                stroke-width: 8;
                stroke-linecap: round;
                stroke-dasharray: 301;
                stroke-dashoffset: 301;
                animation: fillRing 2s cubic-bezier(0.22,1,0.36,1) 0.5s forwards;
              }

              .check-data-page-wrapper .ring-fill.level-good {
                stroke: url(#hydraGrad);
                --target-offset: 60; /* 80% */
              }
              .check-data-page-wrapper .ring-fill.level-caution {
                stroke: url(#cautionGrad);
                --target-offset: 151; /* 50% */
              }

              @keyframes fillRing {
                to { stroke-dashoffset: var(--target-offset); }
              }

              .check-data-page-wrapper .ring-center {
                position: absolute;
                top: 50%; left: 50%;
                transform: translate(-50%, -50%);
                text-align: center;
              }

              .check-data-page-wrapper .ring-score {
                font-family: var(--font-display);
                font-size: 26px;
                font-weight: 800;
                line-height: 1;
                color: var(--teal);
              }

              .check-data-page-wrapper .ring-label {
                font-size: 9px;
                font-family: var(--font-mono);
                letter-spacing: 1px;
                color: var(--muted);
                text-transform: uppercase;
              }

              .check-data-page-wrapper .hydro-details { flex: 1; }

              .check-data-page-wrapper .hydro-status {
                font-family: var(--font-display);
                font-size: 22px;
                font-weight: 800;
                margin-bottom: 6px;
                color: var(--teal);
              }

              .check-data-page-wrapper .hydro-status.caution { color: var(--amber); }
              .check-data-page-wrapper .hydro-status.alert { color: var(--red); }

              .check-data-page-wrapper .hydro-desc {
                font-size: 13px;
                color: var(--muted);
                line-height: 1.6;
                margin-bottom: 14px;
              }

              .check-data-page-wrapper .hydro-tags {
                display: flex;
                flex-wrap: wrap;
                gap: 7px;
              }

              .check-data-page-wrapper .tag {
                background: var(--teal-dim);
                border: 1px solid rgba(0,212,200,0.2);
                color: var(--teal);
                font-size: 11px;
                font-weight: 600;
                padding: 4px 10px;
                border-radius: 20px;
                font-family: var(--font-mono);
              }
              .check-data-page-wrapper .tag.amber { background: var(--amber-dim); border-color: rgba(245,166,35,0.2); color: var(--amber); }

              /* ── 7-DAY HYDRA TIMELINE ── */
              .check-data-page-wrapper .timeline-card {
                background: var(--surface);
                border: 1px solid var(--border);
                border-radius: 20px;
                padding: 22px 20px;
                margin-bottom: 16px;
              }

              .check-data-page-wrapper .day-bars {
                display: flex;
                gap: 8px;
                align-items: flex-end;
                height: 80px;
                margin: 20px 0 10px;
              }

              .check-data-page-wrapper .day-col { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 6px; }

              .check-data-page-wrapper .bar-wrap {
                width: 100%;
                height: 72px;
                background: var(--surface2);
                border-radius: 6px;
                position: relative;
                overflow: hidden;
                cursor: pointer;
              }

              .check-data-page-wrapper .bar-fill {
                position: absolute;
                bottom: 0; left: 0; right: 0;
                border-radius: 6px;
                transition: height 0.8s cubic-bezier(0.22,1,0.36,1);
                animation: riseBar 1.2s cubic-bezier(0.22,1,0.36,1) both;
              }

              @keyframes riseBar {
                from { height: 0 !important; }
              }

              .check-data-page-wrapper .bar-fill.high { background: linear-gradient(180deg, var(--teal), rgba(0,212,200,0.4)); }
              .check-data-page-wrapper .bar-fill.mid  { background: linear-gradient(180deg, var(--amber), rgba(245,166,35,0.4)); }
              .check-data-page-wrapper .bar-fill.low  { background: linear-gradient(180deg, var(--red), rgba(255,94,94,0.4)); }

              .check-data-page-wrapper .bar-wrap:hover .bar-tooltip { opacity: 1; transform: translateY(0); }

              .check-data-page-wrapper .bar-tooltip {
                position: absolute;
                top: -36px; left: 50%;
                transform: translateX(-50%) translateY(4px);
                background: #2a3048;
                border: 1px solid var(--border);
                border-radius: 8px;
                padding: 4px 8px;
                font-size: 10px;
                font-family: var(--font-mono);
                color: var(--text);
                white-space: nowrap;
                opacity: 0;
                transition: all 0.2s;
                pointer-events: none;
                z-index: 10;
              }

              .check-data-page-wrapper .day-label { font-size: 10px; color: var(--muted); font-weight: 500; }

              /* ── INSIGHT CARDS ── */
              .check-data-page-wrapper .insight-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 16px; }

              .check-data-page-wrapper .insight-card {
                background: var(--surface);
                border: 1px solid var(--border);
                border-radius: 16px;
                padding: 18px 16px;
              }

              .check-data-page-wrapper .insight-icon {
                font-size: 22px;
                margin-bottom: 10px;
              }

              .check-data-page-wrapper .insight-value {
                font-family: var(--font-display);
                font-size: 24px;
                font-weight: 800;
                line-height: 1;
                margin-bottom: 4px;
              }

              .check-data-page-wrapper .insight-key {
                font-size: 11px;
                color: var(--muted);
                font-weight: 400;
                line-height: 1.4;
              }

              .check-data-page-wrapper .delta {
                display: inline-flex;
                align-items: center;
                gap: 3px;
                font-size: 11px;
                font-family: var(--font-mono);
                font-weight: 700;
                margin-top: 6px;
                padding: 2px 7px;
                border-radius: 10px;
              }

              .check-data-page-wrapper .delta.up { color: var(--teal); background: var(--teal-dim); }
              .check-data-page-wrapper .delta.down { color: var(--red); background: var(--red-dim); }

              /* ── BREED INTEL ── */
              .check-data-page-wrapper .breed-card {
                background: linear-gradient(135deg, #161c2e, #1a2038);
                border: 1px solid rgba(244,101,30,0.2);
                border-radius: 20px;
                padding: 22px 20px;
                margin-bottom: 16px;
                position: relative;
                overflow: hidden;
              }

              .check-data-page-wrapper .breed-card::after {
                content: 'BREED INTEL';
                position: absolute;
                right: -20px; top: 20px;
                font-family: var(--font-mono);
                font-size: 8px;
                letter-spacing: 3px;
                color: rgba(244,101,30,0.15);
                transform: rotate(90deg);
              }

              .check-data-page-wrapper .breed-title {
                font-family: var(--font-display);
                font-size: 13px;
                font-weight: 700;
                color: var(--orange);
                margin-bottom: 10px;
                display: flex;
                align-items: center;
                gap: 8px;
              }

              .check-data-page-wrapper .breed-body {
                font-size: 13px;
                color: var(--muted);
                line-height: 1.65;
              }

              .check-data-page-wrapper .breed-body strong { color: var(--text); font-weight: 500; }

              .check-data-page-wrapper .compare-bar {
                margin-top: 16px;
                background: var(--surface2);
                border-radius: 6px;
                height: 8px;
                position: relative;
                overflow: hidden;
              }

              .check-data-page-wrapper .compare-fill {
                height: 100%;
                border-radius: 6px;
                background: linear-gradient(90deg, var(--orange), var(--amber));
                animation: growBar 1.5s cubic-bezier(0.22,1,0.36,1) 0.8s both;
              }

              @keyframes growBar { from { width: 0 !important; } }

              .check-data-page-wrapper .compare-labels {
                display: flex;
                justify-content: space-between;
                margin-top: 6px;
                font-size: 10px;
                color: var(--muted);
                font-family: var(--font-mono);
              }

              /* ── ALERT BANNER ── */
              .check-data-page-wrapper .alert-banner {
                background: rgba(255,94,94,0.07);
                border: 1px solid rgba(255,94,94,0.2);
                border-radius: 16px;
                padding: 16px 18px;
                margin-bottom: 16px;
                display: flex;
                gap: 14px;
                align-items: flex-start;
              }

              .check-data-page-wrapper .alert-icon {
                width: 36px; height: 36px;
                background: var(--red-dim);
                border-radius: 10px;
                display: flex; align-items: center; justify-content: center;
                font-size: 18px;
                flex-shrink: 0;
              }

              .check-data-page-wrapper .alert-text { flex: 1; }
              .check-data-page-wrapper .alert-title { font-weight: 600; font-size: 14px; margin-bottom: 4px; }
              .check-data-page-wrapper .alert-desc { font-size: 12px; color: var(--muted); line-height: 1.5; }

              /* ── PREMIUM LOCK ── */
              .check-data-page-wrapper .premium-gate {
                background: var(--surface);
                border: 1px dashed rgba(255,255,255,0.12);
                border-radius: 20px;
                padding: 32px 24px;
                margin-bottom: 16px;
                text-align: center;
                position: relative;
                overflow: hidden;
              }

              .check-data-page-wrapper .premium-gate::before {
                content: '';
                position: absolute;
                inset: 0;
                background: linear-gradient(180deg, transparent 60%, rgba(0,212,200,0.04) 100%);
                pointer-events: none;
              }

              .check-data-page-wrapper .lock-icon {
                font-size: 32px;
                margin-bottom: 12px;
                filter: grayscale(1) opacity(0.5);
              }

              .check-data-page-wrapper .gate-title {
                font-family: var(--font-display);
                font-size: 18px;
                font-weight: 800;
                margin-bottom: 8px;
                color: var(--muted);
              }

              .check-data-page-wrapper .gate-desc {
                font-size: 13px;
                color: var(--muted);
                line-height: 1.6;
                margin-bottom: 20px;
                max-width: 260px;
                margin-left: auto;
                margin-right: auto;
              }

              .check-data-page-wrapper .gate-preview {
                background: var(--surface2);
                border-radius: 12px;
                padding: 14px 16px;
                margin-bottom: 20px;
                text-align: left;
                opacity: 0.5;
                filter: blur(3px);
                pointer-events: none;
                user-select: none;
              }

              .check-data-page-wrapper .gate-preview-row {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 6px 0;
                border-bottom: 1px solid var(--border);
                font-size: 12px;
              }
              .check-data-page-wrapper .gate-preview-row:last-child { border-bottom: none; }

              /* ── PRICING CARDS ── */
              .check-data-page-wrapper .pricing-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 20px; }

              .check-data-page-wrapper .price-card {
                background: var(--surface2);
                border: 1px solid var(--border);
                border-radius: 16px;
                padding: 18px 14px;
                text-align: center;
                cursor: pointer;
                transition: all 0.2s;
                position: relative;
              }

              .check-data-page-wrapper .price-card.active {
                border-color: var(--teal);
                background: rgba(0,212,200,0.04);
                box-shadow: 0 0 32px rgba(0,212,200,0.08);
              }

              .check-data-page-wrapper .price-card.hot {
                border-color: var(--orange);
                background: rgba(244,101,30,0.04);
              }

              .check-data-page-wrapper .best-tag {
                position: absolute;
                top: -10px; left: 50%;
                transform: translateX(-50%);
                background: var(--orange);
                color: #fff;
                font-size: 9px;
                font-family: var(--font-mono);
                font-weight: 700;
                letter-spacing: 1px;
                padding: 3px 10px;
                border-radius: 10px;
                text-transform: uppercase;
              }

              .check-data-page-wrapper .price-tier {
                font-size: 10px;
                font-family: var(--font-mono);
                letter-spacing: 2px;
                color: var(--muted);
                text-transform: uppercase;
                margin-bottom: 8px;
              }

              .check-data-page-wrapper .price-amount {
                font-family: var(--font-display);
                font-size: 28px;
                font-weight: 800;
                color: var(--text);
                line-height: 1;
                margin-bottom: 4px;
              }

              .check-data-page-wrapper .price-period {
                font-size: 11px;
                color: var(--muted);
                margin-bottom: 14px;
              }

              .check-data-page-wrapper .price-features {
                list-style: none;
                text-align: left;
                margin-bottom: 16px;
              }

              .check-data-page-wrapper .price-features li {
                font-size: 11px;
                color: var(--muted);
                padding: 4px 0;
                display: flex;
                align-items: center;
                gap: 7px;
              }

              .check-data-page-wrapper .price-features li .check { color: var(--teal); font-size: 12px; }
              .check-data-page-wrapper .price-features li .lock-x { color: var(--muted); font-size: 12px; opacity: 0.4; }

              .check-data-page-wrapper .price-cta {
                display: block;
                width: 100%;
                padding: 10px;
                border-radius: 10px;
                border: 1px solid var(--border);
                background: transparent;
                color: var(--text);
                font-size: 12px;
                font-weight: 600;
                font-family: var(--font-body);
                cursor: pointer;
                transition: all 0.2s;
              }

              .check-data-page-wrapper .price-cta.primary {
                background: var(--orange);
                border-color: var(--orange);
                box-shadow: 0 4px 20px rgba(244,101,30,0.3);
              }

              .check-data-page-wrapper .price-cta:hover { opacity: 0.85; }

              /* ── BOTTOM NAV ── */
              .check-data-page-wrapper .bottom-nav {
                position: fixed;
                bottom: 0; left: 0; right: 0;
                background: rgba(13,15,20,0.95);
                backdrop-filter: blur(20px);
                border-top: 1px solid var(--border);
                display: flex;
                justify-content: space-around;
                padding: 12px 0 20px;
                z-index: 100;
              }

              .check-data-page-wrapper .nav-item {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 4px;
                cursor: pointer;
                opacity: 0.4;
                transition: opacity 0.2s;
                padding: 4px 16px;
              }

              .check-data-page-wrapper .nav-item.active { opacity: 1; }

              .check-data-page-wrapper .nav-item .nav-icon { font-size: 20px; }
              .check-data-page-wrapper .nav-item .nav-label {
                font-size: 9px;
                font-family: var(--font-mono);
                letter-spacing: 1px;
                text-transform: uppercase;
                color: var(--muted);
              }
              .check-data-page-wrapper .nav-item.active .nav-label { color: var(--orange); }

              /* ── TAB SWITCHER ── */
              .check-data-page-wrapper .tab-row {
                display: flex;
                gap: 8px;
                margin-bottom: 20px;
                background: var(--surface2);
                border-radius: 12px;
                padding: 4px;
              }

              .check-data-page-wrapper .tab {
                flex: 1;
                text-align: center;
                padding: 8px 4px;
                border-radius: 9px;
                font-size: 12px;
                font-weight: 600;
                color: var(--muted);
                cursor: pointer;
                transition: all 0.2s;
              }

              .check-data-page-wrapper .tab.active {
                background: var(--surface);
                color: var(--text);
                box-shadow: 0 2px 8px rgba(0,0,0,0.3);
              }

              /* ── LAST SCAN ── */
              .check-data-page-wrapper .scan-pill {
                display: inline-flex;
                align-items: center;
                gap: 7px;
                background: var(--surface2);
                border: 1px solid var(--border);
                border-radius: 20px;
                padding: 6px 14px;
                font-size: 11px;
                color: var(--muted);
                font-family: var(--font-mono);
                margin-bottom: 20px;
              }

              .check-data-page-wrapper .scan-dot {
                width: 6px; height: 6px;
                border-radius: 50%;
                background: var(--teal);
                box-shadow: 0 0 8px var(--teal);
                animation: pulse 2s ease-in-out infinite;
              }

              @keyframes pulse {
                0%,100% { opacity: 1; transform: scale(1); }
                50% { opacity: 0.5; transform: scale(0.8); }
              }

              .check-data-page-wrapper .fade-in { animation: fadeIn 0.6s ease both; }
              @keyframes fadeIn { from { opacity:0; transform:translateY(12px); } }

              .check-data-page-wrapper .delay-1 { animation-delay: 0.1s; }
              .check-data-page-wrapper .delay-2 { animation-delay: 0.2s; }
              .check-data-page-wrapper .delay-3 { animation-delay: 0.3s; }
              .check-data-page-wrapper .delay-4 { animation-delay: 0.4s; }
              .check-data-page-wrapper .delay-5 { animation-delay: 0.5s; }
            `}</style>
            <div className="check-data-page-wrapper">
            <div className="header">
              <div className="header-top">
                <div className="brand">ScooperInsights</div>
                <div className={`tier-badge ${isPremium ? 'premium' : ''}`} id="tierBadge" onClick={toggleTier}>
                  <div className="dot"></div>
                  <span id="tierLabel">{isPremium ? 'Premium · $29/mo' : 'Essential · $9/mo'}</span>
                </div>
              </div>
              <div className="pet-hero">
                <div className="pet-avatar">🐶</div>
                <div>
                  <div className="pet-name">Hydra</div>
                  <div className="pet-meta">French Bulldog · <span>3 years old</span> · ScooperLeash™ Connected</div>
                </div>
              </div>
            </div>

            <div className="main">

              <div className="scan-pill fade-in">
                <div className="scan-dot"></div>
                Last scoop-seal scan: <strong style={{color:'var(--text)'}}>2h 14m ago</strong> · 7 readings this week
              </div>

              <div className="tab-row fade-in">
                <div className="tab active">Hydration</div>
                <div className="tab">Metabolic</div>
                <div className="tab">Exertion</div>
                <div className="tab">Digest</div>
              </div>

              <div className="hydro-hero fade-in delay-1">
                <div className="section-label">Hydration Index · Today</div>
                <div className="hydro-score-row">
                  <div className="hydra-ring-wrap">
                    <svg className="hydra-ring-svg" viewBox="0 0 120 120">
                      <defs>
                        <linearGradient id="hydraGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#00d4c8"/>
                          <stop offset="100%" stopColor="#00f0e0"/>
                        </linearGradient>
                        <linearGradient id="cautionGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f5a623"/>
                          <stop offset="100%" stopColor="#ffcf75"/>
                        </linearGradient>
                      </defs>
                      <circle className="ring-bg" cx="60" cy="60" r="48"/>
                      <circle className={hydraRingClass} cx="60" cy="60" r="48" style={hydraRingStyle}/>
                    </svg>
                    <div className="ring-center">
                      <div className="ring-score">{isPremium ? '80' : '50'}</div>
                      <div className="ring-label">/100</div>
                    </div>
                  </div>

                  <div className="hydro-details">
                    <div className={hydroStatusClass}>{isPremium ? 'Well Hydrated' : 'Slightly Dehydrated'}</div>
                    <div className="hydro-desc">{isPremium ? 'Scoop-seal data shows healthy moisture output. Urine concentration within normal range for breed.' : 'Moisture output is below the optimal baseline. Encourage more water intake.'}</div>
                    <div className="hydro-tags">
                      <div className="tag">{isPremium ? '💧 Optimal' : '💧 Caution'}</div>
                      <div className="tag amber">⚡ 3-day trend ↑</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="timeline-card fade-in delay-2">
                <div className="section-label">7-Day Hydra Colors</div>

                <div className="day-bars">
                  <div className="day-col">
                    <div className="bar-wrap">
                      <div className="bar-fill low" style={{height:'32%', animationDelay:'0.4s'}}></div>
                      <div className="bar-tooltip">Score: 32</div>
                    </div>
                    <div className="day-label">Mon</div>
                  </div>
                  <div className="day-col">
                    <div className="bar-wrap">
                      <div className="bar-fill mid" style={{height:'55%', animationDelay:'0.5s'}}></div>
                      <div className="bar-tooltip">Score: 55</div>
                    </div>
                    <div className="day-label">Tue</div>
                  </div>
                  <div className="day-col">
                    <div className="bar-wrap">
                      <div className="bar-fill high" style={{height:'88%', animationDelay:'0.6s'}}></div>
                       <div className="bar-tooltip">Score: 88</div>
                    </div>
                    <div className="day-label">Wed</div>
                  </div>
                  <div className="day-col">
                    <div className="bar-wrap">
                      <div className="bar-fill high" style={{height:'76%', animationDelay:'0.7s'}}></div>
                       <div className="bar-tooltip">Score: 76</div>
                    </div>
                    <div className="day-label">Thu</div>
                  </div>
                  <div className="day-col">
                    <div className="bar-wrap">
                      <div className="bar-fill mid" style={{height:'62%', animationDelay:'0.8s'}}></div>
                       <div className="bar-tooltip">Score: 62</div>
                    </div>
                    <div className="day-label">Fri</div>
                  </div>
                  <div className="day-col">
                    <div className="bar-wrap">
                      <div className="bar-fill high" style={{height:'91%', animationDelay:'0.9s'}}></div>
                       <div className="bar-tooltip">Score: 91</div>
                    </div>
                    <div className="day-label">Sat</div>
                  </div>
                  <div className="day-col">
                    <div className="bar-wrap">
                      <div className="bar-fill high" style={{height:'80%', animationDelay:'1.0s'}}></div>
                       <div className="bar-tooltip">Score: 80</div>
                    </div>
                    <div className="day-label">Today</div>
                  </div>
                </div>
              </div>
              
              <div className="insight-grid fade-in delay-3">
                <div className="insight-card">
                    <div className="insight-icon">🫀</div>
                    <div className="insight-value">92</div>
                    <div className="insight-key">Avg. Exertion HR (bpm)</div>
                </div>
                <div className="insight-card">
                    <div className="insight-icon">🏃</div>
                    <div className="insight-value">2.1</div>
                    <div className="insight-key">Activity Score (mi)</div>
                </div>
              </div>

            <div className="bottom-nav">
              <div className="nav-item active">
                <div className="nav-icon">📊</div>
                <div className="nav-label">Insights</div>
              </div>
              <div className="nav-item">
                <div className="nav-icon">📜</div>
                <div className="nav-label">Journal</div>
              </div>
              <div className="nav-item">
                <div className="nav-icon">⚙️</div>
                <div className="nav-label">Device</div>
              </div>
              <div className="nav-item">
                <div className="nav-icon">👤</div>
                <div className="nav-label">Profile</div>
              </div>
            </div>
            </div>
            </div>
        </div>
    )
}
