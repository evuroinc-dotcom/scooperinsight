'use client';
import React, { useState, useEffect } from 'react';
import { ArrowLeft, Share2, MoreVertical, LayoutGrid } from 'lucide-react';
import Link from 'next/link';

export default function CheckDataPage() {
    const [bpm, setBpm] = useState(127);
    const [steps, setSteps] = useState(4832);

    useEffect(() => {
        const bpmInterval = setInterval(() => {
            setBpm(b => b + Math.floor(Math.random() * 5) - 2);
        }, 1000);

        const stepsInterval = setInterval(() => {
            setSteps(s => s + 1);
        }, 2000);

        return () => {
            clearInterval(bpmInterval);
            clearInterval(stepsInterval);
        };
    }, []);

    const stepsGoal = 8000;
    const stepsPercentage = (steps / stepsGoal) * 100;

    return (
        <div className="check-data-page-wrapper">
            <style jsx global>{`
              :root {
                  --bg: #04060d;
                  --aqua: #00e5ff;
                  --text: #f0f2f8;
                  --font-display: 'Exo 2', sans-serif;
              }
              .check-data-page-wrapper {
                  background: var(--bg);
                  min-height: 100vh;
                  font-family: 'DM Sans', sans-serif;
                  overflow-x: hidden;
                  color: var(--text);
              }

              /* ── HYDRA HEADER ── */
              .hydra-header {
                position: relative;
                width: 100%;
                clip-path: ellipse(100% 100% at 50% 0%);
                background: linear-gradient(185deg, #001a2e 0%, #002d4a 25%, #003d5c 50%, #004f6e 70%, #00334a 85%, #001220 100%);
                padding-bottom: 52px;
                overflow: hidden;
              }

              /* Caustic layers */
              .caustics { position:absolute; inset:0; pointer-events:none; z-index:0; }
              .caustic-orb { position:absolute; border-radius:50%; filter:blur(60px); mix-blend-mode:screen; animation:drift linear infinite; }
              .c1{width:340px;height:340px;top:-80px;left:-60px;background:radial-gradient(circle,rgba(0,180,220,.2)0%,transparent 70%);animation-duration:18s;}
              .c-human{width:200px;height:200px;top:-20px;right:-20px;background:radial-gradient(circle,rgba(255,80,80,.15)0%,transparent 70%);animation-duration:12s;}

              @keyframes drift{0%{transform:translate(0,0)scale(1)}50%{transform:translate(20px,30px)scale(1.1)}100%{transform:translate(0,0)scale(1)}}

              .scan-line{position:absolute;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,rgba(0,220,255,.4),transparent);animation:scanY 6s ease-in-out infinite;z-index:1;}
              @keyframes scanY{0%{top:0%;opacity:0}50%{opacity:1}100%{top:100%;opacity:0}}

              /* TOP BAR */
              .hdr-content{position:relative;z-index:10;padding:24px 24px 0;}
              .top-bar{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:32px;}
              .evuro-mark{font-family:'Exo 2',sans-serif;font-weight:900;font-size:18px;letter-spacing:4px;color:rgba(255,255,255,.9);position:relative;}
              .evuro-mark::after{content:'';position:absolute;left:0;bottom:-4px;width:100%;height:1px;background:linear-gradient(90deg,var(--aqua),transparent);}

              /* HUMAN CORNER */
              .human-corner{display:flex;flex-direction:column;align-items:flex-end;gap:8px;}
              .hc-card{background:rgba(30,8,8,.7);backdrop-filter:blur(16px);border:1px solid rgba(255,80,80,.2);border-radius:16px;padding:12px 16px;min-width:160px;}
              .hc-bpm-val{font-family:'Exo 2',sans-serif;font-size:28px;font-weight:900;color:#ff6b6b;text-shadow:0 0 14px rgba(255,80,80,.6);}
              .heart-icon{animation:heartbeat 1s infinite;}
              @keyframes heartbeat{0%,100%{transform:scale(1)}50%{transform:scale(1.15)}}
              .ecg-wrap{width:100%;height:22px;margin:8px 0;overflow:hidden;}
              .ecg-svg{width:200%;height:100%;animation:ecgScroll 2s linear infinite;}
              @keyframes ecgScroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}

              /* HYDRA CENTER */
              .hydra-center{display:flex;flex-direction:column;align-items:center;padding-bottom:32px;}
              .hydra-bell-wrap{position:relative;width:140px;height:180px;margin-bottom:20px;}
              .hydra-bell-svg{width:100%;height:100%;filter:drop-shadow(0 0 20px rgba(0,200,255,.5));animation:float 4s ease-in-out infinite;}
              @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
              .hydra-name{font-family:'Exo 2',sans-serif;font-size:64px;font-weight:900;background:linear-gradient(135deg,#a0ecff,#0096c7);-webkit-background-clip:text;-webkit-text-fill-color:transparent;}

              /* WALK BANNER SYNC */
              .walk-banner {
                margin: 0 20px 20px; background: rgba(255,255,255,.03); backdrop-filter: blur(10px);
                border: 1px solid rgba(255,255,255,.07); border-radius: 20px; padding: 16px;
                display: flex; align-items: center; justify-content: space-between;
              }
              .wb-side{display:flex;align-items:center;gap:12px;flex:1;}
              .wb-orb{width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:18px;}
              .wb-orb.dog{background:rgba(0,180,255,.2);box-shadow:0 0 10px rgba(0,180,255,.3);}
              .wb-orb.human{background:rgba(255,80,80,.15);box-shadow:0 0 10px rgba(255,80,80,.2);}
              .wb-sync{font-size:20px;animation:spin 4s linear infinite;}
              @keyframes spin{to{transform:rotate(360deg)}}

              /* STEPS BAR */
              .steps-bar-track{height:4px;background:rgba(255,140,60,.1);border-radius:2px;margin-top:8px;}
              .steps-bar-fill{height:100%;background:linear-gradient(90deg,#ff6b6b,#f4651e);border-radius:2px;transition:width .5s;}

              .hero-section{padding:48px 24px;text-align:center;}
              .hero-cta{display:inline-flex;align-items:center;gap:12px;background:linear-gradient(135deg,#0077b6,#00b4d8);padding:14px 32px;border-radius:50px;font-weight:700;color:white;text-decoration:none;box-shadow:0 10px 30px rgba(0,180,216,.4);}
            `}</style>

            <div className="hydra-header">
                <div className="caustics">
                    <div className="caustic-orb c1"></div>
                    <div className="caustic-orb c-human"></div>
                </div>
                <div className="scan-line"></div>

                <div className="hdr-content">
                    <div className="top-bar">
                        <Link href="/" className="evuro-mark">EVURO</Link>
                        <div className="human-corner">
                            <div className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Leash Handle · Active</div>
                            <div className="hc-card">
                                <div className="flex items-center gap-3">
                                    <span className="heart-icon text-xl">❤️</span>
                                    <span className="hc-bpm-val">{bpm}</span>
                                    <span className="text-[10px] font-mono text-white/30 uppercase mt-2">BPM</span>
                                </div>
                                <div className="ecg-wrap">
                                    <svg className="ecg-svg" viewBox="0 0 400 22" preserveAspectRatio="none">
                                        <polyline points="0,11 20,11 24,11 28,2 32,18 36,11 48,11 52,6 56,11 76,11 80,11 84,2 88,18 92,11 104,11 108,6 112,11 132,11 136,11 140,2 144,18 148,11 160,11 164,6 168,11 188,11 192,11 196,2 200,18 204,11" 
                                            fill="none" stroke="#ff6b6b" strokeWidth="1.5" strokeLinecap="round" />
                                        <polyline points="204,11 224,11 228,11 232,2 236,18 240,11 252,11 256,6 260,11 280,11 284,11 288,2 292,18 296,11 308,11 312,6 316,11 336,11 340,11 344,2 348,18 352,11 364,11 368,6 372,11 392,11 396,11 400,11" 
                                            fill="none" stroke="#ff6b6b" strokeWidth="1.5" strokeLinecap="round" />
                                    </svg>
                                </div>
                                <div className="flex justify-between items-baseline">
                                    <span className="text-lg font-bold text-orange-400">{new Intl.NumberFormat().format(steps)}</span>
                                    <span className="text-[9px] font-mono text-white/30 uppercase">Steps Today</span>
                                </div>
                                <div className="steps-bar-track">
                                    <div className="steps-bar-fill" style={{width: `${stepsPercentage}%`}}></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="hydra-center">
                        <div className="hydra-bell-wrap">
                            <svg className="hydra-bell-svg" viewBox="0 0 160 200" fill="none">
                                <path d="M80 198 C80 198 14 148 8 100 C2 52 20 8 80 4 C140 8 158 52 152 100 C146 148 80 198 80 198 Z" 
                                    fill="url(#waterGrad)" stroke="rgba(0,229,255,0.4)" strokeWidth="2" />
                                <defs>
                                    <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.8" />
                                        <stop offset="100%" stopColor="#0077b6" />
                                    </linearGradient>
                                </defs>
                                <text x="80" y="110" textAnchor="middle" fontSize="32">💧</text>
                            </svg>
                        </div>
                        <h1 className="hydra-name">HYDRA</h1>
                        <p className="text-[10px] font-mono tracking-[4px] text-cyan-400/60 uppercase">Wellness Intelligence</p>
                    </div>
                </div>

                <div className="walk-banner">
                    <div className="wb-side">
                        <div className="wb-orb dog">🐾</div>
                        <div>
                            <div className="text-[9px] font-mono text-white/30 uppercase">Sync · Dog</div>
                            <div className="font-bold text-cyan-400">Stable</div>
                        </div>
                    </div>
                    <div className="wb-sync text-white/20">🔄</div>
                    <div className="wb-side justify-end text-right">
                        <div>
                            <div className="text-[9px] font-mono text-white/30 uppercase">Sync · Walker</div>
                            <div className="font-bold text-rose-400">{bpm} BPM</div>
                        </div>
                        <div className="wb-orb human">🚶</div>
                    </div>
                </div>
            </div>

            <div className="hero-section">
                <h2 className="hero-title">From <strong>Two Perspectives</strong>, One Walk</h2>
                <p className="hero-body">
                    The EvuroPet system correlates biometric data from both pet and walker, offering a unique, contextual understanding of shared activity.
                </p>
                <div className="flex justify-center gap-4 mt-8">
                    <Link href="/enhanced-report" className="hero-cta">
                        View Wellness Journal
                    </Link>
                    <Link href="/" className="px-8 py-3 rounded-full border border-white/10 hover:bg-white/5 transition-all text-sm font-semibold">
                        Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
}
