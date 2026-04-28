'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function CheckDataPage() {
    const [bpm, setBpm] = useState(127);
    const [steps, setSteps] = useState(4832);

    useEffect(() => {
        const bpmInterval = setInterval(() => {
            setBpm(b => {
              const variance = Math.floor(Math.random() * 5) - 2;
              return Math.min(160, Math.max(60, b + variance));
            });
        }, 1200);

        const stepsInterval = setInterval(() => {
            setSteps(s => s + 1);
        }, 2500);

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

              .caustics { position:absolute; inset:0; pointer-events:none; z-index:0; }
              .caustic-orb { position:absolute; border-radius:50%; filter:blur(60px); mix-blend-mode:screen; animation:drift linear infinite; }
              .c1{width:340px;height:340px;top:-80px;left:-60px;background:radial-gradient(circle,rgba(0,180,220,.25)0%,transparent 70%);animation-duration:18s;}
              .c2{width:280px;height:280px;top:20px;right:-40px;background:radial-gradient(circle,rgba(0,220,255,.18)0%,transparent 70%);animation-duration:14s;}
              .c3{width:200px;height:200px;bottom:40px;left:30%;background:radial-gradient(circle,rgba(0,150,200,.2)0%,transparent 70%);animation-duration:20s;}
              .c-human{width:180px;height:180px;top:-20px;right:-20px;background:radial-gradient(circle,rgba(255,80,80,.14)0%,transparent 70%);animation-duration:12s;}

              @keyframes drift{0%{transform:translate(0,0)scale(1)}25%{transform:translate(30px,-20px)scale(1.08)}50%{transform:translate(-20px,30px)scale(.94)}75%{transform:translate(15px,10px)scale(1.04)}100%{transform:translate(0,0)scale(1)}}

              .ripple-wrap{position:absolute;inset:0;pointer-events:none;z-index:0;overflow:hidden;}
              .ripple{position:absolute;border-radius:50%;border:1px solid rgba(0,200,255,.1);animation:rippleOut 8s ease-out infinite;}
              .ripple:nth-child(1){width:200px;height:200px;top:30%;left:10%;animation-delay:0s;}
              .ripple:nth-child(2){width:300px;height:300px;top:10%;right:5%;animation-delay:2.5s;}
              .ripple:nth-child(3){width:160px;height:160px;bottom:25%;right:20%;animation-delay:5s;}
              @keyframes rippleOut{0%{transform:scale(.4);opacity:.6}100%{transform:scale(2.2);opacity:0}}

              .scan-line{position:absolute;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent 0%,rgba(0,220,255,.35)50%,transparent 100%);animation:scanY 6s ease-in-out infinite;pointer-events:none;z-index:1;}
              @keyframes scanY{0%{top:0%;opacity:0}10%{opacity:1}90%{opacity:.5}100%{top:100%;opacity:0}}

              .depth-grid{position:absolute;inset:0;pointer-events:none;z-index:0;background-image:linear-gradient(rgba(0,200,255,.03)1px,transparent 1px),linear-gradient(90deg,rgba(0,200,255,.03)1px,transparent 1px);background-size:48px 48px;}

              .hdr-content{position:relative;z-index:10;padding:18px 20px 0;}
              .top-bar{display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:24px;gap:10px;}

              .evuro-mark{
                font-family:'Exo 2',sans-serif;font-weight:900;font-size:16px;
                letter-spacing:4px;text-transform:uppercase;color:rgba(255,255,255,.9);
                position:relative;padding-bottom:5px;flex-shrink:0;margin-top:4px;
              }
              .evuro-mark::after{content:'';position:absolute;left:0;bottom:0;right:0;height:1px;background:linear-gradient(90deg,rgba(0,200,255,.6),transparent);}

              .human-corner { display: flex; flex-direction: column; align-items: flex-end; gap: 6px; flex-shrink: 0; }
              .hc-label { font-family: 'Space Mono', monospace; font-size: 8px; letter-spacing: 2px; text-transform: uppercase; color: rgba(255,120,120,.5); }
              .hc-card { background: rgba(30, 8, 8, 0.7); backdrop-filter: blur(16px); border: 1px solid rgba(255,80,80,.2); border-radius: 16px; padding: 10px 14px; display: flex; flex-direction: column; gap: 8px; position: relative; overflow: hidden; min-width: 140px; }
              .hc-card::before { content: ''; position: absolute; top:0; left:0; right:0; height:1px; background: linear-gradient(90deg, transparent, rgba(255,80,80,.4), transparent); }
              .hc-bpm-row { display: flex; align-items: center; gap: 9px; }
              .heart-icon { font-size: 18px; animation: heartbeat 1s ease-in-out infinite; filter: drop-shadow(0 0 6px rgba(255,80,80,.8)); flex-shrink: 0; }
              @keyframes heartbeat { 0%,100%{ transform:scale(1); } 14% { transform:scale(1.22); } 28% { transform:scale(1); } 42% { transform:scale(1.12); } 70% { transform:scale(1); } }
              .hc-bpm-val { font-family: 'Exo 2', sans-serif; font-size: 26px; font-weight: 900; line-height: 1; color: #ff6b6b; text-shadow: 0 0 14px rgba(255,80,80,.6); }
              .hc-bpm-unit { font-family: 'Space Mono', monospace; font-size: 9px; color: rgba(255,120,120,.5); letter-spacing: 1px; align-self: flex-end; padding-bottom: 3px; }
              .ecg-wrap { width: 100%; height: 22px; overflow: hidden; position: relative; }
              .ecg-svg { width: 200%; height: 100%; animation: ecgScroll 1.8s linear infinite; }
              @keyframes ecgScroll { from{transform:translateX(0)} to{transform:translateX(-50%)} }
              .hc-steps-row { display: flex; align-items: center; gap: 7px; padding-top: 6px; border-top: 1px solid rgba(255,80,80,.12); }
              .step-icon { font-size: 13px; flex-shrink:0; }
              .hc-steps-val { font-family: 'Exo 2', sans-serif; font-size: 15px; font-weight: 700; color: rgba(255,180,120,.9); text-shadow: 0 0 8px rgba(255,140,60,.4); }
              .hc-steps-key { font-family: 'Space Mono', monospace; font-size: 8px; letter-spacing: 1px; color: rgba(255,140,60,.4); text-transform: uppercase; }
              .handle-badge { display: inline-flex; align-items: center; gap: 5px; background: rgba(255,80,80,.08); border: 1px solid rgba(255,80,80,.15); border-radius: 10px; padding: 3px 8px; font-family: 'Space Mono', monospace; font-size: 8px; letter-spacing: 1px; color: rgba(255,120,120,.5); text-transform: uppercase; }
              .handle-dot { width: 5px; height: 5px; border-radius: 50%; background: #ff6b6b; box-shadow: 0 0 6px #ff6b6b; animation: livePulse 1.2s ease-in-out infinite; }
              @keyframes livePulse{0%,100%{opacity:1}50%{opacity:.3}}

              .hydra-center{display:flex;flex-direction:column;align-items:center;padding:0 20px 14px;}
              .hydra-bell-wrap{position:relative;width:140px;height:176px;margin-bottom:16px;cursor:pointer;}
              .hydra-bell-svg{width:100%;height:100%;filter:drop-shadow(0 0 22px rgba(0,200,255,.5)) drop-shadow(0 0 44px rgba(0,150,220,.3));animation:floatDrop 4s ease-in-out infinite;}
              @keyframes floatDrop{0%,100%{transform:translateY(0)scale(1)}50%{transform:translateY(-9px)scale(1.02)}}
              .hydra-ring-outer{position:absolute;inset:-14px;border-radius:50% 50% 50% 50%/40% 40% 60% 60%;border:1px solid rgba(0,200,255,.18);animation:ringPulse 3s ease-in-out infinite;}
              .hydra-ring-outer2{position:absolute;inset:-26px;border-radius:50% 50% 50% 50%/40% 40% 60% 60%;border:1px solid rgba(0,200,255,.08);animation:ringPulse 3s ease-in-out infinite .8s;}
              @keyframes ringPulse{0%,100%{opacity:.5;transform:scale(1)}50%{opacity:.2;transform:scale(1.04)}}

              .hydra-name{
                font-family:'Exo 2',sans-serif;
                font-size:clamp(46px,12vw,64px);font-weight:900;letter-spacing:-1px;line-height:1;
                margin-bottom:4px;
                background:linear-gradient(135deg,#a0ecff 0%,#00d4f5 30%,#0096c7 60%,#caf0f8 100%);
                -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
                filter:drop-shadow(0 0 14px rgba(0,200,255,.4));
                animation:nameFade .8s ease .2s both;
              }
              .hydra-sub{font-family:'Space Mono',monospace;font-size:9px;letter-spacing:3px;text-transform:uppercase;color:rgba(0,200,255,.45);margin-bottom:20px;animation:nameFade .8s ease .4s both;}
              @keyframes nameFade{from{opacity:0;transform:translateY(12px);filter:blur(5px) drop-shadow(0 0 14px rgba(0,200,255,.4))}to{opacity:1;transform:translateY(0);filter:drop-shadow(0 0 14px rgba(0,200,255,.4))}}

              .hydration-status{ display:flex;align-items:center;gap:10px; background:rgba(0,50,80,.6);backdrop-filter:blur(12px); border:1px solid rgba(0,200,255,.2);border-radius:28px; padding:9px 18px 9px 12px;margin-bottom:18px; animation:nameFade .8s ease .5s both; }
              .hydration-orb{width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,#00b4d8,#0077b6);display:flex;align-items:center;justify-content:center;font-size:17px;box-shadow:0 0 12px rgba(0,180,216,.5);animation:orbPulse 2s ease-in-out infinite;}
              @keyframes orbPulse{0%,100%{box-shadow:0 0 12px rgba(0,180,216,.5)}50%{box-shadow:0 0 22px rgba(0,229,255,.8)}}
              .hs-label{font-size:12px;font-weight:600;color:rgba(200,240,255,.95);line-height:1.2;}
              .hs-value{font-family:'Space Mono',monospace;font-size:9px;color:rgba(0,200,255,.55);letter-spacing:1px;}

              .stats-strip{display:flex;gap:9px;width:100%;animation:nameFade .8s ease .6s both;}
              .stat-pill{flex:1;background:rgba(0,40,65,.7);backdrop-filter:blur(8px);border:1px solid rgba(0,200,255,.1);border-radius:13px;padding:11px 9px;text-align:center;cursor:pointer;transition:border-color .2s;position:relative;overflow:hidden;}
              .stat-pill:hover{border-color:rgba(0,229,255,.3);}
              .stat-pill::before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,200,255,.04)0%,transparent 100%);}
              .sp-val{font-family:'Exo 2',sans-serif;font-size:18px;font-weight:700;line-height:1;color:#00e5ff;text-shadow:0 0 10px rgba(0,229,255,.5);margin-bottom:3px;}
              .sp-key{font-size:8px;font-family:'Space Mono',monospace;letter-spacing:1px;text-transform:uppercase;color:rgba(100,200,255,.4);}

              .walk-banner { margin: 0 20px; background: linear-gradient(135deg, rgba(0,30,50,.8), rgba(30,8,8,.6)); border: 1px solid rgba(255,255,255,.07); border-radius: 16px; padding: 13px 16px; display: flex; align-items: center; justify-content: space-between; gap: 12px; position: relative; z-index: 10; animation: nameFade .8s ease .7s both; overflow: hidden; }
              .walk-banner::before { content:''; position:absolute; inset:0; background: linear-gradient(90deg, rgba(0,200,255,.04) 0%, transparent 50%, rgba(255,80,80,.04) 100%); }
              .wb-side { display: flex; align-items: center; gap: 9px; flex:1; }
              .wb-orb { width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 16px; flex-shrink:0; }
              .wb-orb.dog { background: rgba(0,150,200,.2); box-shadow:0 0 10px rgba(0,200,255,.3); }
              .wb-orb.human { background: rgba(200,50,50,.15); box-shadow:0 0 10px rgba(255,80,80,.25); }
              .wb-label { font-size: 10px; color: rgba(200,240,255,.5); font-family:'Space Mono',monospace; letter-spacing:.5px; }
              .wb-val { font-size: 13px; font-weight: 600; color: rgba(200,240,255,.9); margin-top: 1px; }
              .wb-sync { font-size: 20px; animation:syncSpin 4s linear infinite; }
              @keyframes syncSpin{0%,100%{transform:rotate(0)}50%{transform:rotate(180deg)}}

              .hero-section{padding:40px 24px 32px;text-align:center;position:relative;background:#04060d;}
              .hero-section::before{content:'';position:absolute;top:-2px;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,rgba(0,200,255,.25),transparent);}
              .hero-title{font-family:'Exo 2',sans-serif;font-size:clamp(20px,5vw,26px);font-weight:300;color:rgba(200,240,255,.9);line-height:1.4;margin-bottom:14px;font-style:italic;}
              .hero-title strong{font-weight:900;font-style:normal;background:linear-gradient(90deg,#00d4f5,#caf0f8);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
              .hero-body{font-size:13px;color:rgba(150,220,255,.45);line-height:1.75;max-width:480px;margin:0 auto 22px;}
              .hero-cta{display:inline-flex;align-items:center;gap:10px;background:linear-gradient(135deg,#0077b6,#00b4d8);border:none;border-radius:50px;padding:13px 26px;font-family:'Exo 2',sans-serif;font-size:13px;font-weight:700;color:#fff;letter-spacing:.5px;cursor:pointer;box-shadow:0 0 28px rgba(0,180,216,.35),0 4px 16px rgba(0,0,0,.4);transition:all .22s;text-decoration:none;}
              .hero-cta:hover{box-shadow:0 0 44px rgba(0,229,255,.55),0 6px 24px rgba(0,0,0,.5);transform:translateY(-2px);}

              .steps-bar-wrap { margin-top: 5px; }
              .steps-bar-track { height:3px; background:rgba(255,140,60,.15); border-radius:99px; overflow:hidden; }
              .steps-bar-fill  {
                height:100%; border-radius:99px;
                background:linear-gradient(90deg,rgba(255,100,60,.6),rgba(255,180,80,.8));
                transition: width 1s cubic-bezier(.22,1,.36,1);
              }
              .steps-bar-label { display:flex;justify-content:space-between; font-family:'Space Mono',monospace;font-size:7px; color:rgba(255,140,60,.3);margin-top:3px;letter-spacing:.5px; }
            `}</style>

            <div className="hydra-header">
                <div className="caustics">
                    <div className="caustic-orb c1"></div>
                    <div className="caustic-orb c2"></div>
                    <div className="caustic-orb c3"></div>
                    <div className="caustic-orb c-human"></div>
                </div>
                <div className="depth-grid"></div>
                <div className="ripple-wrap">
                    <div className="ripple"></div><div className="ripple"></div><div className="ripple"></div>
                </div>
                <div className="scan-line"></div>

                <div className="hdr-content">
                    <div className="top-bar">
                        <Link href="/" className="evuro-mark">EVURO</Link>
                        <div className="human-corner">
                            <div className="hc-label">Walker · Handle Sensor</div>
                            <div className="hc-card">
                                <div className="hc-bpm-row">
                                    <div className="heart-icon">❤️</div>
                                    <div className="hc-bpm-val">{bpm}</div>
                                    <div className="hc-bpm-unit">BPM</div>
                                </div>
                                <div className="ecg-wrap">
                                    <svg className="ecg-svg" viewBox="0 0 400 22" preserveAspectRatio="none">
                                        <defs>
                                            <linearGradient id="ecgGrad" x1="0" y1="0" x2="1" y2="0">
                                                <stop offset="0%" stopColor="rgba(255,80,80,0)"/>
                                                <stop offset="30%" stopColor="rgba(255,80,80,.6)"/>
                                                <stop offset="70%" stopColor="rgba(255,80,80,.6)"/>
                                                <stop offset="100%" stopColor="rgba(255,80,80,0)"/>
                                            </linearGradient>
                                        </defs>
                                        <polyline points="0,11 20,11 24,11 28,2 32,18 36,11 48,11 52,6 56,11 76,11 80,11 84,2 88,18 92,11 104,11 108,6 112,11 132,11 136,11 140,2 144,18 148,11 160,11 164,6 168,11 188,11 192,11 196,2 200,18 204,11" 
                                            fill="none" stroke="url(#ecgGrad)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        <polyline points="204,11 224,11 228,11 232,2 236,18 240,11 252,11 256,6 260,11 280,11 284,11 288,2 292,18 296,11 308,11 312,6 316,11 336,11 340,11 344,2 348,18 352,11 364,11 368,6 372,11 392,11 396,11 400,11" 
                                            fill="none" stroke="url(#ecgGrad)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <div className="hc-steps-row">
                                    <div className="step-icon">👟</div>
                                    <div style={{flex: 1}}>
                                        <div style={{display:'flex', alignItems:'baseline', gap:'5px'}}>
                                            <div className="hc-steps-val">{new Intl.NumberFormat().format(steps)}</div>
                                            <div className="hc-steps-key">steps today</div>
                                        </div>
                                        <div className="steps-bar-wrap">
                                            <div className="steps-bar-track">
                                                <div className="steps-bar-fill" style={{width: `${stepsPercentage}%`}}></div>
                                            </div>
                                            <div className="steps-bar-label"><span>0</span><span>Goal: 8k</span></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="handle-badge">
                                <div className="handle-dot"></div>
                                Leash Handle Sensor
                            </div>
                        </div>
                    </div>

                    <div className="hydra-center">
                        <div className="hydra-bell-wrap">
                            <div className="hydra-ring-outer"></div>
                            <div className="hydra-ring-outer2"></div>
                            <svg className="hydra-bell-svg" viewBox="0 0 160 200" fill="none">
                                <defs>
                                    <clipPath id="dropClip2">
                                        <path d="M80 198 C80 198 14 148 8 100 C2 52 20 8 80 4 C140 8 158 52 152 100 C146 148 80 198 80 198 Z"/>
                                    </clipPath>
                                    <linearGradient id="wg2" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#00b4d8" stopOpacity=".9"/>
                                        <stop offset="50%" stopColor="#0077b6" stopOpacity=".95"/>
                                        <stop offset="100%" stopColor="#023e8a" stopOpacity="1"/>
                                    </linearGradient>
                                </defs>
                                <path d="M80 198 C80 198 14 148 8 100 C2 52 20 8 80 4 C140 8 158 52 152 100 C146 148 80 198 80 198 Z"
                                    stroke="rgba(0,200,255,.4)" strokeWidth="1.5" fill="url(#wg2)" opacity=".95"/>
                                <g clipPath="url(#dropClip2)">
                                    <rect x="0" y="0" width="160" height="200" fill="url(#wg2)"/>
                                    <text x="80" y="90" textAnchor="middle" fontSize="36" opacity="0.9">💧</text>
                                    <text x="80" y="130" textAnchor="middle" font-family="'Exo 2', sans-serif" fontSize="18" fontWeight="900" letter-spacing="3" fill="rgba(200,245,255,0.9)">HYDRA</text>
                                </g>
                            </svg>
                        </div>
                        <h1 className="hydra-name">HYDRA</h1>
                        <p className="hydra-sub">Hydration Intelligence</p>
                        
                        <div className="hydration-status">
                            <div className="hydration-orb">🧪</div>
                            <div>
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

                <div className="walk-banner">
                    <div className="wb-side">
                        <div className="wb-orb dog">🐾</div>
                        <div>
                            <div className="wb-label">Hydra · BPM</div>
                            <div className="wb-val">142</div>
                        </div>
                    </div>
                    <div className="wb-center">
                        <div className="wb-sync text-cyan-400">🔄</div>
                        <div className="wb-sync-label uppercase">Sync</div>
                    </div>
                    <div className="wb-side justify-end text-right">
                        <div>
                            <div className="wb-label">Walker · BPM</div>
                            <div className="wb-val">{bpm}</div>
                        </div>
                        <div className="wb-orb human">🚶</div>
                    </div>
                </div>
            </div>

            <div className="hero-section">
                <p className="hero-eyebrow">Shared Wellness Insights</p>
                <h2 className="hero-title">From <strong>Two Perspectives</strong>, One Walk</h2>
                <p className="hero-body">
                    The ScooperLeash™ system correlates biometric data from both pet and walker, offering a unique, contextual understanding of shared activity and its impact on health.
                </p>
                <div className="flex flex-col items-center gap-4">
                    <Link href="/science" className="hero-cta">
                        Learn About the Science
                    </Link>
                    <Link href="/" className="text-xs text-cyan-400/50 hover:text-cyan-400 transition-colors uppercase tracking-widest mt-4">
                        Back to Dashboard
                    </Link>
                </div>
            </div>
            
            <div className="breed-section border-t border-white/5">
                <p className="breed-label">Explore Breed-Specific Intel</p>
                <input type="text" className="breed-search" placeholder="Search over 200+ breeds..." />
            </div>
        </div>
    );
}
