
'use client';
import React from 'react';

export default function CheckDataPage() {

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
                    --font-display: 'Exo 2', sans-serif;
                    --font-body: 'DM Sans', sans-serif;
                    --font-mono: 'Space Mono', monospace;
                    --aqua: #00e5ff;
                }
                .check-data-page-wrapper {
                    background: #04060d;
                    min-height: 100vh;
                    font-family: 'DM Sans', sans-serif;
                    overflow-x: hidden;
                }

                .check-data-page-wrapper * { margin:0; padding:0; box-sizing:border-box; }
                
                .hydra-header {
                position: relative;
                width: 100%;
                /* Bell / drop shape via clip-path */
                clip-path: ellipse(100% 100% at 50% 0%);
                background: linear-gradient(185deg,
                    #001a2e 0%,
                    #002d4a 25%,
                    #003d5c 50%,
                    #004f6e 70%,
                    #00334a 85%,
                    #001220 100%
                );
                padding-bottom: 48px;
                overflow: hidden;
                }

                /* Animated water caustic light layer */
                .caustics {
                position: absolute; inset: 0; pointer-events: none; z-index: 0;
                }
                .caustic-orb {
                position: absolute; border-radius: 50%;
                filter: blur(60px); mix-blend-mode: screen; animation: drift linear infinite;
                }
                .c1 { width:340px; height:340px; top:-80px; left:-60px; background:radial-gradient(circle, rgba(0,180,220,0.25) 0%, transparent 70%); animation-duration:18s; animation-delay:-3s; }
                .c2 { width:280px; height:280px; top:20px; right:-40px; background:radial-gradient(circle, rgba(0,220,255,0.18) 0%, transparent 70%); animation-duration:14s; animation-delay:-7s; }
                .c3 { width:200px; height:200px; bottom:40px; left:30%; background:radial-gradient(circle, rgba(0,150,200,0.2) 0%, transparent 70%); animation-duration:20s; animation-delay:-11s; }
                .c4 { width:160px; height:160px; top:60%; right:20%; background:radial-gradient(circle, rgba(100,230,255,0.12) 0%, transparent 70%); animation-duration:16s; animation-delay:-5s; }

                @keyframes drift {
                0%   { transform: translate(0,0) scale(1); }
                25%  { transform: translate(30px,-20px) scale(1.08); }
                50%  { transform: translate(-20px,30px) scale(0.94); }
                75%  { transform: translate(15px,10px) scale(1.04); }
                100% { transform: translate(0,0) scale(1); }
                }

                /* Water ripple rings */
                .ripple-wrap {
                position: absolute; inset:0; pointer-events:none; z-index:0; overflow:hidden;
                }
                .ripple {
                position: absolute; border-radius: 50%;
                border: 1px solid rgba(0,200,255,0.12);
                animation: rippleOut 8s ease-out infinite;
                }
                .ripple:nth-child(1){ width:200px;height:200px; top:30%; left:10%; animation-delay:0s;}
                .ripple:nth-child(2){ width:300px;height:300px; top:10%; right:5%; animation-delay:2.5s;}
                .ripple:nth-child(3){ width:160px;height:160px; bottom:25%; right:20%; animation-delay:5s;}

                @keyframes rippleOut {
                0%   { transform:scale(.4); opacity:.6; }
                100% { transform:scale(2.2); opacity:0; }
                }

                /* Bioluminescent scan line */
                .scan-line {
                position:absolute; left:0; right:0; height:1px;
                background:linear-gradient(90deg, transparent 0%, rgba(0,220,255,0.4) 50%, transparent 100%);
                animation:scanY 5s ease-in-out infinite;
                pointer-events:none; z-index:1;
                }
                @keyframes scanY {
                0%  { top:0%; opacity:0; }
                10% { opacity:1; }
                90% { opacity:.6; }
                100%{ top:100%; opacity:0; }
                }

                /* Grid / depth lines */
                .depth-grid {
                position:absolute; inset:0; pointer-events:none; z-index:0;
                background-image:
                    linear-gradient(rgba(0,200,255,0.03) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(0,200,255,0.03) 1px, transparent 1px);
                background-size: 48px 48px;
                }

                /* ── TOP BAR ── */
                .hdr-content { position:relative; z-index:10; padding:20px 28px 0; }
                .top-bar {
                display: flex;
                align-items: center;
                justify-content: space-between;
                margin-bottom: 32px;
                }

                .evuro-mark {
                font-family: 'Exo 2', sans-serif;
                font-weight: 900;
                font-size: 18px;
                letter-spacing: 4px;
                text-transform: uppercase;
                color: rgba(255,255,255,0.9);
                position: relative;
                }
                .evuro-mark::after {
                content: '';
                position: absolute; left:0; bottom:-4px; right:0; height:1px;
                background: linear-gradient(90deg, var(--aqua), transparent);
                }

                .pet-chip {
                display: flex;
                align-items: center;
                gap: 12px;
                }
                .pet-chip-text { text-align: right; }
                .pet-chip-name {
                font-family: 'Exo 2', sans-serif;
                font-size: 15px;
                font-weight: 700;
                color: #00e5ff;
                letter-spacing: .5px;
                text-shadow: 0 0 12px rgba(0,229,255,0.5);
                }
                .pet-chip-breed {
                font-size: 11px;
                color: rgba(150,220,255,0.6);
                font-family: 'Space Mono', monospace;
                letter-spacing: 1px;
                }

                /* ── THE HYDRA BELL DROP ── */
                .hydra-center {
                display: flex;
                flex-direction: column;
                align-items: center;
                padding: 0 24px 16px;
                }

                /* Bell / teardrop SVG wrapper */
                .hydra-bell-wrap {
                position: relative;
                width: 160px;
                height: 200px;
                margin-bottom: 20px;
                cursor: pointer;
                }

                .hydra-bell-svg {
                width: 100%; height: 100%;
                filter: drop-shadow(0 0 24px rgba(0,200,255,0.5))
                        drop-shadow(0 0 48px rgba(0,150,220,0.3));
                animation: floatDrop 4s ease-in-out infinite;
                }

                @keyframes floatDrop {
                0%,100% { transform: translateY(0) scale(1); }
                50%      { transform: translateY(-10px) scale(1.02); }
                }

                /* Water fill animation inside the drop */
                .water-fill {
                animation: waterRise 3s cubic-bezier(.22,1,.36,1) 0.5s both;
                }
                @keyframes waterRise {
                from { transform: translateY(80px); opacity:0; }
                to   { transform: translateY(0); opacity:1; }
                }

                /* Hydra name — the bell IS the letter H-shape concept */
                .hydra-name {
                font-family: 'Exo 2', sans-serif;
                font-size: clamp(52px, 14vw, 72px);
                font-weight: 900;
                letter-spacing: -1px;
                line-height: 1;
                margin-bottom: 6px;
                background: linear-gradient(135deg,
                    #a0ecff 0%,
                    #00d4f5 30%,
                    #0096c7 60%,
                    #00b4d8 80%,
                    #caf0f8 100%
                );
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
                text-shadow: none;
                filter: drop-shadow(0 0 16px rgba(0,200,255,0.4));
                animation: nameFade .8s ease .2s both;
                }
                @keyframes nameFade {
                from { opacity:0; transform:translateY(14px); filter:blur(6px) drop-shadow(0 0 16px rgba(0,200,255,.4)); }
                to   { opacity:1; transform:translateY(0); filter:drop-shadow(0 0 16px rgba(0,200,255,.4)); }
                }

                .hydra-sub {
                font-family: 'Space Mono', monospace;
                font-size: 10px;
                letter-spacing: 3px;
                text-transform: uppercase;
                color: rgba(0,200,255,0.5);
                margin-bottom: 24px;
                animation: nameFade .8s ease .4s both;
                }

                /* Hydration ring around the drop */
                .hydra-ring-outer {
                position: absolute;
                inset: -16px;
                border-radius: 50% 50% 50% 50% / 40% 40% 60% 60%;
                border: 1px solid rgba(0,200,255,0.2);
                animation: ringPulse 3s ease-in-out infinite;
                }
                .hydra-ring-outer2 {
                position: absolute;
                inset: -28px;
                border-radius: 50% 50% 50% 50% / 40% 40% 60% 60%;
                border: 1px solid rgba(0,200,255,0.1);
                animation: ringPulse 3s ease-in-out infinite .8s;
                }
                @keyframes ringPulse {
                0%,100% { opacity:.5; transform:scale(1); }
                50%      { opacity:.2; transform:scale(1.04); }
                }

                /* ── HYDRATION STATUS ── */
                .hydration-status {
                display: flex;
                align-items: center;
                gap: 10px;
                background: rgba(0,50,80,0.6);
                backdrop-filter: blur(12px);
                border: 1px solid rgba(0,200,255,0.2);
                border-radius: 28px;
                padding: 10px 20px 10px 14px;
                margin-bottom: 22px;
                animation: nameFade .8s ease .5s both;
                }
                .hydration-orb {
                width: 36px; height: 36px;
                border-radius: 50%;
                background: linear-gradient(135deg, #00b4d8, #0077b6);
                display: flex; align-items: center; justify-content: center;
                font-size: 18px;
                box-shadow: 0 0 14px rgba(0,180,216,.5);
                animation: orbPulse 2s ease-in-out infinite;
                }
                @keyframes orbPulse {
                0%,100%{ box-shadow:0 0 14px rgba(0,180,216,.5); }
                50%    { box-shadow:0 0 24px rgba(0,229,255,.8); }
                }
                .hs-text { }
                .hs-label { font-size:13px; font-weight:600; color:rgba(200,240,255,0.95); line-height:1.2; }
                .hs-value { font-family:'Space Mono',monospace; font-size:10px; color:rgba(0,200,255,0.6); letter-spacing:1px; }

                /* ── STATS ROW ── */
                .stats-strip {
                display: flex;
                gap: 10px;
                width: 100%;
                animation: nameFade .8s ease .6s both;
                }
                .stat-pill {
                flex: 1;
                background: rgba(0,40,65,0.7);
                backdrop-filter: blur(8px);
                border: 1px solid rgba(0,200,255,0.12);
                border-radius: 14px;
                padding: 12px 10px;
                text-align: center;
                position: relative;
                overflow: hidden;
                transition: border-color .2s;
                cursor: pointer;
                }
                .stat-pill:hover { border-color: rgba(0,229,255,0.35); }
                .stat-pill::before {
                content:''; position:absolute; inset:0;
                background:linear-gradient(180deg, rgba(0,200,255,0.04) 0%, transparent 100%);
                }
                .sp-val {
                font-family: 'Exo 2', sans-serif;
                font-size: 20px; font-weight: 700; line-height:1;
                color: #00e5ff;
                text-shadow: 0 0 10px rgba(0,229,255,0.5);
                margin-bottom: 3px;
                }
                .sp-key {
                font-size: 9px; font-family: 'Space Mono', monospace;
                letter-spacing: 1px; text-transform: uppercase;
                color: rgba(100,200,255,0.45);
                }

                /* ── MENU GRID BUTTON ── */
                .menu-grid {
                width: 36px; height: 36px;
                display: grid; grid-template-columns: 1fr 1fr; gap: 3px;
                padding: 6px; cursor: pointer;
                }
                .mg-dot {
                border-radius: 2px;
                background: rgba(0,229,255,0.5);
                transition: .2s;
                }
                .menu-grid:hover .mg-dot { background: rgba(0,229,255,1); }

                /* ── HERO TEXT BELOW ── */
                .hero-section {
                padding: 48px 28px 36px;
                text-align: center;
                position: relative;
                }
                .hero-section::before {
                content:'';
                position:absolute; top:-2px; left:0; right:0; height:2px;
                background:linear-gradient(90deg, transparent, rgba(0,200,255,0.3), transparent);
                }

                .hero-eyebrow {
                font-family: 'Space Mono', monospace;
                font-size: 10px; letter-spacing: 3px;
                text-transform: uppercase; color: rgba(0,200,255,0.5);
                margin-bottom: 12px;
                }
                .hero-title {
                font-family: 'Exo 2', sans-serif;
                font-size: clamp(22px, 5vw, 28px);
                font-weight: 300;
                color: rgba(200,240,255,0.95);
                line-height: 1.35;
                margin-bottom: 16px;
                font-style: italic;
                }
                .hero-title strong {
                font-weight: 900; font-style: normal;
                background: linear-gradient(90deg, #00d4f5, #caf0f8);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
                }
                .hero-body {
                font-size: 14px; color: rgba(150,220,255,0.55);
                line-height: 1.75; max-width: 480px; margin: 0 auto 24px;
                }
                .hero-cta {
                display: inline-flex; align-items: center; gap: 10px;
                background: linear-gradient(135deg, #0077b6, #00b4d8);
                border: none; border-radius: 50px;
                padding: 14px 28px;
                font-family: 'Exo 2', sans-serif;
                font-size: 14px; font-weight: 700;
                color: #fff; letter-spacing: .5px;
                cursor: pointer;
                box-shadow: 0 0 32px rgba(0,180,216,0.4), 0 4px 20px rgba(0,0,0,0.4);
                transition: all .22s;
                text-decoration: none;
                }
                .hero-cta:hover {
                box-shadow: 0 0 48px rgba(0,229,255,0.6), 0 6px 28px rgba(0,0,0,0.5);
                transform: translateY(-2px);
                }
                .hero-cta-dot {
                width:8px; height:8px; border-radius:50%;
                background:#fff; opacity:.7;
                animation:orbPulse 1.5s ease-in-out infinite;
                }

                /* Water bottom edge */
                .water-edge {
                position: relative;
                margin-top: -2px;
                overflow: hidden;
                line-height:0;
                }
                .water-edge svg { display:block; width:100%; }

                /* ── BREED SECTION ── */
                .breed-section {
                padding: 32px 24px;
                background: #060c14;
                }
                .breed-label {
                font-family: 'Space Mono', monospace;
                font-size: 10px; letter-spacing: 2.5px; text-transform: uppercase;
                color: rgba(0,200,255,0.35); margin-bottom: 18px;
                }
                .breed-search {
                width: 100%;
                background: rgba(0,20,35,0.8);
                border: 1px solid rgba(0,200,255,0.2);
                border-radius: 14px;
                padding: 14px 20px;
                color: rgba(200,240,255,0.7);
                font-family: 'DM Sans', sans-serif;
                font-size: 14px;
                outline: none;
                transition: border-color .2s, box-shadow .2s;
                }
                .breed-search:focus {
                border-color: rgba(0,200,255,0.5);
                box-shadow: 0 0 20px rgba(0,200,255,0.1);
                }
                .breed-search::placeholder { color: rgba(100,180,220,0.3); }

            `}</style>
            <div className="check-data-page-wrapper">
                <div className="hydra-header">
                  <div className="caustics">
                    <div className="caustic-orb c1"></div>
                    <div className="caustic-orb c2"></div>
                    <div className="caustic-orb c3"></div>
                    <div className="caustic-orb c4"></div>
                  </div>
                  <div className="depth-grid"></div>
                  <div className="ripple-wrap">
                    <div className="ripple"></div>
                    <div className="ripple"></div>
                    <div className="ripple"></div>
                  </div>
                  <div className="scan-line"></div>

                  <div className="hdr-content">
                    <div className="top-bar">
                      <div className="evuro-mark">EVURO</div>
                      <div className="pet-chip">
                        <div className="pet-chip-text">
                          <div className="pet-chip-name">Hydra (French Bulldog)</div>
                          <div className="pet-chip-breed">3 years old</div>
                        </div>
                        <div className="menu-grid">
                          <div className="mg-dot"></div><div className="mg-dot"></div>
                          <div className="mg-dot"></div><div className="mg-dot"></div>
                        </div>
                      </div>
                    </div>

                    <div className="hydra-center">

                      <div className="hydra-bell-wrap">
                        <div className="hydra-ring-outer"></div>
                        <div className="hydra-ring-outer2"></div>

                        <svg className="hydra-bell-svg" viewBox="0 0 160 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <defs>
                            <clipPath id="dropClip">
                              <path d="
                                M80 198
                                C80 198 14 148 8 100
                                C2 52 20 8 80 4
                                C140 8 158 52 152 100
                                C146 148 80 198 80 198
                                Z
                              "/>
                            </clipPath>

                            <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#00b4d8" stopOpacity="0.9"/>
                              <stop offset="50%" stopColor="#0077b6" stopOpacity="0.95"/>
                              <stop offset="100%" stopColor="#023e8a" stopOpacity="1"/>
                            </linearGradient>

                            <linearGradient id="glassGrad" x1="0" y1="0" x2="1" y2="1">
                              <stop offset="0%" stopColor="white" stopOpacity="0.18"/>
                              <stop offset="50%" stopColor="white" stopOpacity="0.04"/>
                              <stop offset="100%" stopColor="white" stopOpacity="0.0"/>
                            </linearGradient>

                            <filter id="glow">
                              <feGaussianBlur stdDeviation="4" result="blur"/>
                              <feComposite in="SourceGraphic" in2="blur" operator="over"/>
                            </filter>

                            <linearGradient id="shimmer" x1="0" y1="0" x2="1" y2="0">
                              <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                              <stop offset="40%" stopColor="rgba(255,255,255,0)" />
                              <stop offset="50%" stopColor="rgba(255,255,255,0.25)" />
                              <stop offset="60%" stopColor="rgba(255,255,255,0)" />
                              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                              <animateTransform attributeName="gradientTransform" type="translate" values="-2 0;2 0;-2 0" dur="3s" repeatCount="indefinite"/>
                            </linearGradient>

                          </defs>

                          <path d="M80 198 C80 198 14 148 8 100 C2 52 20 8 80 4 C140 8 158 52 152 100 C146 148 80 198 80 198 Z"
                            stroke="rgba(0,200,255,0.4)" strokeWidth="1.5"
                            fill="url(#waterGrad)" opacity="0.95"/>

                          <g clipPath="url(#dropClip)" className="water-fill">
                            <rect x="0" y="0" width="160" height="200" fill="url(#waterGrad)"/>

                            <path opacity="0.3">
                              <animate attributeName="d"
                                values="
                                  M0 110 Q40 98 80 108 Q120 118 160 108 L160 200 L0 200 Z;
                                  M0 108 Q40 120 80 110 Q120 100 160 112 L160 200 L0 200 Z;
                                  M0 110 Q40 98 80 108 Q120 118 160 108 L160 200 L0 200 Z
                                "
                                dur="3s" repeatCount="indefinite"/>
                              <animate attributeName="fill" values="#00d4f5;#48cae4;#00d4f5" dur="3s" repeatCount="indefinite"/>
                            </path>

                            <path opacity="0.2">
                              <animate attributeName="d"
                                values="
                                  M0 105 Q40 95 80 105 Q120 115 160 105 L160 108 Q120 118 80 108 Q40 98 0 108 Z;
                                  M0 105 Q40 117 80 107 Q120 97 160 109 L160 112 Q120 100 80 110 Q40 120 0 110 Z;
                                  M0 105 Q40 95 80 105 Q120 115 160 105 L160 108 Q120 118 80 108 Q40 98 0 108 Z
                                "
                                dur="3s" repeatCount="indefinite"/>
                              <animate attributeName="fill" values="rgba(255,255,255,0.8);rgba(200,245,255,0.8);rgba(255,255,255,0.8)" dur="3s" repeatCount="indefinite"/>
                            </path>

                            <circle cx="40" cy="170" r="4" fill="rgba(255,255,255,0.15)">
                              <animate attributeName="cy" values="170;40" dur="4s" repeatCount="indefinite" begin="0s"/>
                              <animate attributeName="opacity" values="0;0.3;0" dur="4s" repeatCount="indefinite" begin="0s"/>
                            </circle>
                            <circle cx="80" cy="180" r="3" fill="rgba(255,255,255,0.12)">
                              <animate attributeName="cy" values="180;50" dur="3.5s" repeatCount="indefinite" begin="1.2s"/>
                              <animate attributeName="opacity" values="0;0.25;0" dur="3.5s" repeatCount="indefinite" begin="1.2s"/>
                            </circle>
                            <circle cx="120" cy="175" r="5" fill="rgba(255,255,255,0.1)">
                              <animate attributeName="cy" values="175;30" dur="5s" repeatCount="indefinite" begin="0.6s"/>
                              <animate attributeName="opacity" values="0;0.2;0" dur="5s" repeatCount="indefinite" begin="0.6s"/>
                            </circle>
                            <circle cx="55" cy="160" r="2" fill="rgba(255,255,255,0.2)">
                              <animate attributeName="cy" values="160;60" dur="4.2s" repeatCount="indefinite" begin="2s"/>
                              <animate attributeName="opacity" values="0;0.35;0" dur="4.2s" repeatCount="indefinite" begin="2s"/>
                            </circle>

                            <ellipse cx="52" cy="60" rx="18" ry="40" fill="url(#glassGrad)" transform="rotate(-15 52 60)"/>

                            <rect x="0" y="0" width="160" height="200" fill="url(#shimmer)" opacity="0.5"/>
                          </g>

                          <path d="M80 198 C80 198 14 148 8 100 C2 52 20 8 80 4 C140 8 158 52 152 100 C146 148 80 198 80 198 Z"
                            stroke="url(#waterGrad)" strokeWidth="3" fill="none" opacity="0.5" filter="url(#glow)"/>

                          <path d="M80 192 C80 192 20 146 14 102 C8 58 26 16 80 12 C134 16 152 58 146 102 C140 146 80 192 80 192 Z"
                            stroke="rgba(150,230,255,0.15)" strokeWidth="1" fill="none"/>

                          <circle cx="80" cy="194" r="3" fill="rgba(200,245,255,0.8)">
                            <animate attributeName="opacity" values="0.8;0.2;0.8" dur="2s" repeatCount="indefinite"/>
                            <animate attributeName="r" values="3;5;3" dur="2s" repeatCount="indefinite"/>
                          </circle>

                          <text x="80" y="90" textAnchor="middle" fontSize="36" opacity="0.9">💧</text>

                          <text x="80" y="130" textAnchor="middle"
                            fontFamily="'Exo 2', sans-serif" fontSize="20" fontWeight="900"
                            letterSpacing="3" fill="rgba(200,245,255,0.9)"
                            filter="url(#glow)">HYDRA</text>
                        </svg>
                      </div>

                      <div className="hydra-name">HYDRA</div>
                      <div className="hydra-sub">Hydration Intelligence</div>

                      <div className="hydration-status">
                        <div className="hydration-orb">💧</div>
                        <div className="hs-text">
                          <div className="hs-label">Status: Optimal</div>
                          <div className="hs-value">SCORE: 82</div>
                        </div>
                      </div>

                      <div className="stats-strip">
                        <div className="stat-pill">
                          <div className="sp-val">1.021</div>
                          <div className="sp-key">Urine Conc.</div>
                        </div>
                        <div className="stat-pill">
                          <div className="sp-val">450ml</div>
                          <div className="sp-key">Volume</div>
                        </div>
                         <div className="stat-pill">
                          <div className="sp-val">+2%</div>
                          <div className="sp-key">Color Dev.</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="hero-section">
                    <div className="hero-eyebrow">Real-Time Pet Health</div>
                    <h1 className="hero-title">From Daily Walks to <strong>Deep Insights</strong></h1>
                    <p className="hero-body">
                        The ScooperLeash™ system uses Near-Infrared (NIR) technology to analyze your dog's waste on the spot, turning a daily chore into a powerful, non-invasive health check.
                    </p>
                    <a href="#" className="hero-cta">
                        <div className="hero-cta-dot"></div>
                        <span>Learn About the Tech</span>
                    </a>
                </div>

                <div className="water-edge">
                  <svg viewBox="0 0 1440 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 24C144 48 288 24 432 24C576 24 720 48 864 48C1008 48 1152 24 1296 24C1440 24 1440 24 1440 24V0H0V24Z" fill="#04060D"/>
                  </svg>
                </div>

                <div className="breed-section">
                    <div className="breed-label">Explore Breed-Specific Intel</div>
                    <input type="text" className="breed-search" placeholder="Search over 200+ breeds..."/>
                </div>
            </div>
        </div>
    );
}

