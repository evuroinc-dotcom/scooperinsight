
'use client';

import React, { useState, useEffect } from 'react';

type PillProps = {
  type: 'teal' | 'amber' | 'red' | 'green';
  children: React.ReactNode;
};

const Pill: React.FC<PillProps> = ({ type, children }) => {
  return <div className={`pill pill-${type}`}>{children}</div>;
};

export default function EnhancedReportPage() {
    const [activeScreen, setActiveScreen] = useState(0);
    const [lastScreen, setLastScreen] = useState(0);
    
    // States for DWI
    const [dwiNum, setDwiNum] = useState<string | number>('—');
    const [dwiStatus, setDwiStatus] = useState('Calculating…');
    const [dwiTags, setDwiTags] = useState<React.ReactNode[]>([]);
    
    // States for mini cards
    const [mlsVal, setMlsVal] = useState<string | number>('—');
    const [esVal, setEsVal] = useState<string | number>('—');
    const [dhsVal, setDhsVal] = useState<string | number>('—');
    const [mlsPill, setMlsPill] = useState<React.ReactNode | null>(null);
    const [esPill, setEsPill] = useState<React.ReactNode | null>(null);
    const [dhsPill, setDhsPill] = useState<React.ReactNode | null>(null);
    
    // State for calibration
    const [calPct, setCalPct] = useState(0);
    
    const go = (screenNum: number) => {
        setLastScreen(activeScreen);
        setActiveScreen(screenNum);
    };

    const back = () => {
        setActiveScreen(lastScreen);
    };
    
    const simulateScan = () => {
        go(2);
        setTimeout(() => go(3), 2500);
        setTimeout(() => {
            let pct = 0;
            const interval = setInterval(() => {
                pct += Math.random() * 15;
                if (pct >= 100) {
                    pct = 100;
                    clearInterval(interval);
                    setTimeout(() => go(4), 1000);
                }
                setCalPct(Math.round(pct));
            }, 200);
        }, 3000);
        setTimeout(() => go(5), 9000);
    };

    useEffect(() => {
        const updateDWI = () => {
            setTimeout(() => {
                setDwiNum(82);
                setDwiStatus('Good');
                setDwiTags([
                    <Pill key="1" type="green">✓ Normal</Pill>,
                    <Pill key="2" type="amber">~1 deviation</Pill>
                ]);
                setMlsVal(75);
                setMlsPill(<Pill type="green">Balanced</Pill>);
                setEsVal(92);
                setEsPill(<Pill type="teal">Optimal</Pill>);
                setDhsVal(79);
                setDhsPill(<Pill type="green">Normal</Pill>);
            }, 1400);
        };
        updateDWI();
    }, []);

    const screens = [
        // Screen 0: Home
        { id: 0, content: (
            <div className="screen" id="s0">
                <div className="hdr">
                    <div className="hdr-inner">
                        <div className="hdr-bar">
                            <div className="brand">ScooperInsights</div>
                            <div className="pill pill-teal" style={{fontSize:'10px'}}>🟢 Connected</div>
                        </div>
                        <div className="hdr-pet">
                            <div className="pet-av">🐶</div>
                            <div>
                                <div className="pet-name">Hydra</div>
                                <div className="pet-meta">French Bulldog · <strong>3 yrs</strong> · ScooperLeash™ #4A2F</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="scroll-body">
                    <div className="body">
                        <div style={{fontFamily:'var(--fm)',fontSize:'9px',color:'var(--muted)',letterSpacing:'2px',marginBottom:'14px'}} className="fade-up">MON, FEB 23 — 7:12 AM</div>
                        <div className="card glow-orange fade-up d1">
                            <div className="card-label">Daily Wellness Index</div>
                            <div className="dwi-hero">
                                <div className="dwi-number" style={{color:'var(--orange)'}} id="dwi-num">{dwiNum}</div>
                                <div className="dwi-label" id="dwi-status">{dwiStatus}</div>
                                <div className="dwi-sub" id="dwi-sub">MLS + ES + DHS composite</div>
                            </div>
                            <div style={{display:'flex',gap:'8px',flexWrap:'wrap',justifyContent:'center',marginTop:'10px'}} id="dwi-tags">{dwiTags}</div>
                        </div>
                        <div className="grid3 fade-up d2">
                            <div className="mini-card" style={{cursor:'pointer'}} onClick={() => go(5)}>
                                <div className="mini-val" style={{color:'var(--orange)'}} id="mls-val">{mlsVal}</div>
                                <div className="mini-key">Metabolic Load</div>
                                <div style={{marginTop:'5px'}} id="mls-pill">{mlsPill}</div>
                            </div>
                            <div className="mini-card" style={{cursor:'pointer'}} onClick={() => go(5)}>
                                <div className="mini-val" style={{color:'var(--teal)'}} id="es-val">{esVal}</div>
                                <div className="mini-key">Exertion Score</div>
                                <div style={{marginTop:'5px'}} id="es-pill">{esPill}</div>
                            </div>
                            <div className="mini-card" style={{cursor:'pointer'}} onClick={() => go(5)}>
                                <div className="mini-val" style={{color:'var(--amber)'}} id="dhs-val">{dhsVal}</div>
                                <div className="mini-key">Digestive Health</div>
                                <div style={{marginTop:'5px'}} id="dhs-pill">{dhsPill}</div>
                            </div>
                        </div>
                        <div className="card fade-up d3">
                            <div className="card-label">Quick Access</div>
                            <div style={{display:'flex',flexDirection:'column',gap:'10px'}}>
                                <div onClick={() => go(1)} style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'12px 14px',background:'var(--s2)',borderRadius:'12px',cursor:'pointer',border:'1px solid var(--border)'}}>
                                    <div style={{display:'flex',alignItems:'center',gap:'10px'}}><span style={{fontSize:'20px'}}>📡</span><div><div style={{fontSize:'13px',fontWeight:600}}>Register Device</div><div style={{fontSize:'11px',color:'var(--muted)'}}>Add ScooperLeash™</div></div></div>
                                    <span style={{color:'var(--muted)'}}>›</span>
                                </div>
                                <div onClick={() => go(5)} style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'12px 14px',background:'var(--s2)',borderRadius:'12px',cursor:'pointer',border:'1px solid var(--border)'}}>
                                    <div style={{display:'flex',alignItems:'center',gap:'10px'}}><span style={{fontSize:'20px'}}>📊</span><div><div style={{fontSize:'13px',fontWeight:600}}>Check Data</div><div style={{fontSize:'11px',color:'var(--muted)'}}>View today's insights</div></div></div>
                                    <span style={{color:'var(--muted)'}}>›</span>
                                </div>
                                <div onClick={() => go(9)} style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'12px 14px',background:'var(--s2)',borderRadius:'12px',cursor:'pointer',border:'1px solid var(--border)'}}>
                                    <div style={{display:'flex',alignItems:'center',gap:'10px'}}><span style={{fontSize:'20px'}}>📋</span><div><div style={{fontSize:'13px',fontWeight:600}}>Wellness Report</div><div style={{fontSize:'11px',color:'var(--muted)'}}>Export & share data</div></div></div>
                                    <span style={{color:'var(--muted)'}}>›</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )},
        // Screen 1: Register Device
        { id: 1, content: (
             <div className="screen" id="s1">
                <div className="hdr">
                    <div className="hdr-inner">
                        <div className="hdr-bar">
                            <div className="back-btn" onClick={back}>‹</div>
                            <div className="brand">Add Device</div>
                            <div style={{width:'34px'}}></div>
                        </div>
                    </div>
                </div>
                <div className="scroll-body">
                    <div className="body" style={{paddingTop:'8px'}}>
                        <div className="card fade-up">
                            <div className="card-label" style={{color:'var(--orange)'}}>Step 1: Authenticate</div>
                            <div className="auth-btn">
                                <div className="auth-ico">📧</div>
                                <div className="auth-text">
                                    <div className="auth-title">Sign in with Email</div>
                                    <div className="auth-sub">owner@example.com</div>
                                </div>
                                <div className="auth-arr">›</div>
                            </div>
                            <div className="auth-btn">
                                <div className="auth-ico" style={{fontSize:'20px'}}></div>
                                <div className="auth-text"><div className="auth-title">Sign in with Apple</div></div>
                                <div className="auth-arr">›</div>
                            </div>
                        </div>
                        <div className="card fade-up d1">
                            <div className="card-label">Step 2: Add Device ID</div>
                             <div className="inp-wrap">
                                <label htmlFor="devId" className="inp-label">ScooperLeash ID</label>
                                <input type="text" className="inp" id="devId" placeholder="e.g. SL-PRO-XYZ" defaultValue="SL-PRO-4A2F"/>
                            </div>
                             <div className="inp-wrap">
                                <label htmlFor="petName" className="inp-label">Pet Name</label>
                                <input type="text" className="inp" id="petName" placeholder="e.g. Buddy" defaultValue="Hydra"/>
                            </div>
                            <button className="btn btn-primary" style={{marginTop:'10px'}} onClick={() => go(2)}>Activate Device</button>
                        </div>
                    </div>
                </div>
            </div>
        )},
        // Screen 2: Scan Start
        { id: 2, content: (
            <div className="screen" id="s2">
                 <div className="hdr">
                    <div className="hdr-inner">
                        <div className="hdr-bar">
                            <div className="back-btn" onClick={() => go(0)}>‹</div>
                            <div className="brand">New Scoop Scan</div>
                             <div style={{width:'34px'}}></div>
                        </div>
                    </div>
                </div>
                 <div className="scroll-body">
                    <div className="body" style={{paddingTop:'8px',textAlign:'center'}}>
                        <div className="step-dots">
                          <div className="dot on"></div><div className="dot"></div><div className="dot"></div><div className="dot"></div>
                        </div>
                        <h2 style={{fontFamily:'var(--fd)',fontSize:'20px',fontWeight:800}} className="fade-up">Ready to Scan</h2>
                        <p style={{fontSize:'13px',color:'var(--sub)',lineHeight:1.6,maxWidth:'300px',margin:'6px auto 0'}} className="fade-up d1">
                            After scooping, press the button on the handle to begin NIR analysis.
                        </p>
                        <div className="qr-area fade-up d2">
                            <div className="qr-corners"></div>
                            <div className="qr-corners2"></div>
                            <div className="qr-grid">🐾</div>
                        </div>
                        <button className="btn btn-primary fade-up d3" onClick={simulateScan}>Simulate Scan Start</button>
                        <button className="btn btn-ghost fade-up d4" onClick={() => go(0)}>Cancel</button>
                    </div>
                </div>
            </div>
        )},
        // Screen 3: Calibrating
        { id: 3, content: (
            <div className="screen" id="s3">
                <div className="hdr"><div className="hdr-inner"><div className="hdr-bar"><div className="brand">New Scoop Scan</div></div></div></div>
                 <div className="scroll-body">
                    <div className="body" style={{paddingTop:'8px',textAlign:'center'}}>
                        <div className="step-dots">
                          <div className="dot done"></div><div className="dot on"></div><div className="dot"></div><div className="dot"></div>
                        </div>
                        <h2 style={{fontFamily:'var(--fd)',fontSize:'20px',fontWeight:800}} className="fade-up">Calibrating...</h2>
                        <p style={{fontSize:'13px',color:'var(--sub)',lineHeight:1.6,maxWidth:'300px',margin:'6px auto 0'}} className="fade-up d1">
                            Device is calibrating the NIR sensor array for ambient light conditions.
                        </p>
                        <div className="cal-ring fade-up d2">
                            <svg className="cal-svg" width="140" height="140" viewBox="0 0 140 140">
                                <defs><linearGradient id="calGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#00d4c8"/><stop offset="100%" stopColor="#00f0e0"/></linearGradient></defs>
                                <circle className="cal-stroke-bg" cx="70" cy="70" r="63"/>
                                <circle className="cal-stroke ring-anim" cx="70" cy="70" r="63" style={{'--to': 395 - (395 * (calPct/100)) } as React.CSSProperties} />
                            </svg>
                            <div className="cal-inner">
                                <div className="cal-pct">{calPct}%</div>
                                <div className="cal-lbl">Calibrating</div>
                            </div>
                        </div>
                        <p style={{fontFamily:'var(--fm)',color:'var(--muted)',fontSize:'10px'}} className="fade-up d3">Status: <span style={{color:'var(--teal)'}}>OPTIMAL</span></p>
                    </div>
                </div>
            </div>
        )},
        // Screen 4: Uploading
        { id: 4, content: (
            <div className="screen" id="s4">
                <div className="hdr"><div className="hdr-inner"><div className="hdr-bar"><div className="brand">New Scoop Scan</div></div></div></div>
                <div className="scroll-body">
                    <div className="body" style={{paddingTop:'8px',textAlign:'center'}}>
                         <div className="step-dots">
                            <div className="dot done"></div><div className="dot done"></div><div className="dot done"></div><div className="dot on"></div>
                        </div>
                        <div className="success-ring" style={{color:'var(--green)'}}>✓</div>
                        <h2 style={{fontFamily:'var(--fd)',fontSize:'20px',fontWeight:800}} className="fade-up">Scan Complete</h2>
                        <p style={{fontSize:'13px',color:'var(--sub)',lineHeight:1.6,maxWidth:'300px',margin:'6px auto 18px'}} className="fade-up d1">
                            NIR data captured. Syncing to your phone and generating insights...
                        </p>
                        <p className="fade-up d2" style={{fontFamily:'var(--fm)',color:'var(--muted)',fontSize:'10px'}}>This may take a moment.</p>
                    </div>
                </div>
            </div>
        )},
        // Screen 5: Check Data
        { id: 5, content: (
            <div className="screen" id="s5">
                <div className="hdr">
                    <div className="hdr-inner">
                        <div className="hdr-bar">
                            <div className="back-btn" onClick={() => go(0)}>‹</div>
                            <div className="brand">Today's Data</div>
                            <div style={{width:'34px'}}></div>
                        </div>
                    </div>
                </div>
                <div className="scroll-body">
                    <div className="body">
                        <div className="stabs fade-up">
                            <div className="stab on">Daily Index</div>
                            <div className="stab">Hydration</div>
                            <div className="stab">Nutrition</div>
                        </div>

                        <div className="card glow-orange fade-up d1">
                            <div className="card-label">Daily Wellness Index (DWI)</div>
                             <div className="dwi-hero">
                                <div className="dwi-number" style={{color:'var(--orange)'}}>82</div>
                                <div className="dwi-label">Good</div>
                                <div className="dwi-sub">MLS + ES + DHS composite</div>
                            </div>
                            <div style={{display:'flex',gap:'8px',flexWrap:'wrap',justifyContent:'center',marginTop:'10px'}}>
                                <div className="pill pill-green">✓ Normal</div>
                                <div className="pill pill-amber">~1 deviation</div>
                            </div>
                        </div>

                        <div className="card fade-up d2">
                            <div className="card-label">Score Breakdown</div>
                            <div className="stat-row">
                                <div className="stat-key">Metabolic Load Score (MLS)</div>
                                <div className="stat-val">75 <div className="pill pill-green">Balanced</div></div>
                            </div>
                            <div className="stat-row">
                                <div className="stat-key">Exertion Score (ES)</div>
                                <div className="stat-val">92 <div className="pill pill-teal">Optimal</div></div>
                            </div>
                            <div className="stat-row">
                                <div className="stat-key">Digestive Health Score (DHS)</div>
                                <div className="stat-val">79 <div className="pill pill-green">Normal</div></div>
                            </div>
                        </div>

                         <div className="card fade-up d3">
                            <div className="card-label">Key Deviations from Baseline</div>
                            <div className="dev-item">
                                <div className="dev-dot" style={{background:'var(--amber)'}}></div>
                                <div className="dev-text">
                                    <div className="dev-title">Slightly Elevated Protein</div>
                                    <div className="dev-desc">Protein markers are +12% above the 14-day average. This is a minor deviation.</div>
                                    <div className="dev-sd">1.1 SD from mean</div>
                                </div>
                            </div>
                             <div className="dev-item">
                                <div className="dev-dot" style={{background:'var(--green)'}}></div>
                                <div className="dev-text">
                                    <div className="dev-title">Hydration within Normal Range</div>
                                    <div className="dev-desc">Hydration levels are stable and consistent with recent trends.</div>
                                     <div className="dev-sd">0.3 SD from mean</div>
                                </div>
                            </div>
                        </div>

                         <div className="card fade-up d4">
                             <div className="card-label">Breed Comparison: French Bulldog</div>
                            <p style={{fontSize:'13px',color:'var(--sub)',lineHeight:1.6}}>Hydra's DWI of <strong>82</strong> is slightly above the average for French Bulldogs in our database.</p>
                            <div className="breed-bar-wrap">
                                <div className="breed-bar-labels"><span>50</span><span>Avg: 76</span><span>100</span></div>
                                <div className="breed-track">
                                    <div className="breed-fill" style={{width:'82%'}}></div>
                                    <div className="breed-avg-mark" style={{left:'76%'}}></div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        )}
    ];

    const currentScreen = screens.find(s => s.id === activeScreen);
    const lastScreenComponent = screens.find(s => s.id === lastScreen);
    
    return (
        <div style={{fontFamily: 'var(--fb, sans-serif)'}}>
            <style jsx global>{`
                :root {
                  --bg: #0b0d12; --s1: #131720; --s2: #1a2032; --s3: #212840;
                  --border: rgba(255,255,255,0.07); --border2: rgba(255,255,255,0.12);
                  --orange: #f4651e; --orange2: #ff8040; --o-dim: rgba(244,101,30,0.13);
                  --teal: #00d4c8; --t-dim: rgba(0,212,200,0.11); --amber: #f5a623;
                  --a-dim: rgba(245,166,35,0.11); --red: #ff5a5a; --r-dim: rgba(255,90,90,0.11);
                  --green: #2de08a; --g-dim: rgba(45,224,138,0.11); --text: #eef0f8;
                  --sub: #9aa0bd; --muted: #5a6080; --fd: 'Syne', sans-serif;
                  --fb: 'DM Sans', sans-serif; --fm: 'Space Mono', monospace;
                  --r: 18px; --r-sm: 12px;
                }
                .enhanced-report-page * { margin:0; padding:0; box-sizing:border-box; -webkit-tap-highlight-color:transparent; }
                .enhanced-report-page { height:100vh; overflow:hidden; background:var(--bg); color:var(--text); }
                .frame {
                  width: 390px; height: 780px; margin: 20px auto; background: var(--bg);
                  border-radius: 40px; border: 1.5px solid rgba(255,255,255,0.1);
                  overflow: hidden; position: relative;
                  box-shadow: 0 40px 120px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04);
                }
                @media (max-height:830px) { .frame { margin:8px auto; height:calc(100vh - 16px); border-radius:28px; } }
                @media (max-width:420px) { .frame { width:100%; border-radius:0; border:none; margin:0; height:100vh; } }
                .screens { width:100%; height:100%; position:relative; overflow:hidden; }
                .screen {
                  position:absolute; inset:0; display:flex; flex-direction:column;
                  opacity:0; pointer-events:none; transform:translateX(30px);
                  transition:all 0.38s cubic-bezier(0.22,1,0.36,1); overflow:hidden;
                }
                .screen.active { opacity:1; pointer-events:all; transform:translateX(0); }
                .screen.exit { opacity:0; transform:translateX(-30px); }
                .scroll-body { flex:1; overflow-y:auto; overflow-x:hidden; scrollbar-width:none; }
                .scroll-body::-webkit-scrollbar { display:none; }
                .hdr {
                  background: linear-gradient(150deg, #181e2e 0%, #0f1420 100%);
                  padding: 40px 22px 52px; position: relative; overflow: hidden; flex-shrink: 0;
                }
                .hdr::before {
                  content:''; position:absolute; top:-60px; left:-40px; width:260px; height:260px;
                  background: radial-gradient(circle, rgba(244,101,30,0.22) 0%, transparent 65%);
                  pointer-events:none;
                }
                .hdr::after {
                  content:''; position:absolute; bottom:-1px; left:0; right:0; height:44px;
                  background:var(--bg); border-radius:44px 44px 0 0;
                }
                .hdr-inner { position:relative; z-index:1; }
                .hdr-bar { display:flex; justify-content:space-between; align-items:center; margin-bottom:22px; }
                .brand { font-family:var(--fd); font-size:13px; font-weight:700; letter-spacing:3px; text-transform:uppercase; color:var(--orange); }
                .back-btn {
                  width:34px; height:34px; border-radius:10px; background:rgba(255,255,255,0.06);
                  border:1px solid var(--border); display:flex; align-items:center; justify-content:center;
                  cursor:pointer; color:var(--sub); font-size:16px; transition:.2s; font-family:var(--fm);
                }
                .back-btn:hover { background:rgba(255,255,255,0.1); color:var(--text); }
                .hdr-pet { display:flex; align-items:center; gap:14px; }
                .pet-av {
                  width:56px; height:56px; border-radius:50%; background:linear-gradient(135deg,#1e2535,#2a3048);
                  border:2px solid var(--orange); display:flex; align-items:center; justify-content:center;
                  font-size:26px; flex-shrink:0; box-shadow: 0 0 20px rgba(244,101,30,0.28);
                }
                .pet-name { font-family:var(--fd); font-size:26px; font-weight:800; line-height:1.05; }
                .pet-meta { font-size:12px; color:var(--sub); margin-top:3px; }
                .pet-meta strong { color:var(--text); font-weight:500; }
                .body { padding:0 16px 110px; margin-top:-18px; }
                .card {
                  background:var(--s1); border:1px solid var(--border); border-radius:var(--r);
                  padding:20px 18px; margin-bottom:14px; position:relative; overflow:hidden;
                }
                .card-label {
                  font-family:var(--fm); font-size:9px; letter-spacing:2.5px; text-transform:uppercase;
                  color:var(--muted); margin-bottom:14px; display:flex; align-items:center; gap:7px;
                }
                .card-label::before { content:''; width:14px; height:1px; background:var(--muted); }
                .ring-wrap { position:relative; display:inline-block; }
                .ring-svg { display:block; transform:rotate(-90deg); }
                .ring-bg { fill:none; stroke:var(--s2); stroke-width:7; }
                .ring-fill { fill:none; stroke-width:7; stroke-linecap:round; stroke-dasharray:283; stroke-dashoffset:283; }
                .ring-center { position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); text-align:center; }
                .ring-val { font-family:var(--fd); font-size:22px; font-weight:800; line-height:1; }
                .ring-sub { font-family:var(--fm); font-size:8px; letter-spacing:1px; color:var(--muted); text-transform:uppercase; }
                .prog-bar { background:var(--s2); border-radius:99px; height:7px; overflow:hidden; margin:10px 0 5px; }
                .prog-fill { height:100%; border-radius:99px; transition:width 1.4s cubic-bezier(0.22,1,0.36,1); width:0; }
                .pill { display:inline-flex; align-items:center; gap:5px; padding:4px 10px; border-radius:20px; font-size:11px; font-weight:600; font-family:var(--fm); }
                .pill-teal { background:var(--t-dim); color:var(--teal); border:1px solid rgba(0,212,200,0.2); }
                .pill-amber { background:var(--a-dim); color:var(--amber); border:1px solid rgba(245,166,35,0.2); }
                .pill-red { background:var(--r-dim); color:var(--red); border:1px solid rgba(255,90,90,0.2); }
                .pill-green { background:var(--g-dim); color:var(--green); border:1px solid rgba(45,224,138,0.2); }
                .pill-orange { background:var(--o-dim); color:var(--orange); border:1px solid rgba(244,101,30,0.2); }
                .btn {
                  display:block; width:100%; padding:14px; border-radius:14px; border:none; cursor:pointer;
                  font-family:var(--fb); font-size:15px; font-weight:600; text-align:center;
                  transition:all .2s; text-decoration:none;
                }
                .btn-primary { background:var(--orange); color:#fff; box-shadow:0 6px 24px rgba(244,101,30,0.35); }
                .btn-primary:hover { background:var(--orange2); transform:translateY(-1px); }
                .btn-secondary { background:var(--s2); color:var(--text); border:1px solid var(--border2); }
                .btn-secondary:hover { background:var(--s3); }
                .btn-ghost { background:transparent; color:var(--sub); font-size:13px; padding:10px; }
                .btn-teal { background:var(--teal); color:#0b1a1a; box-shadow:0 6px 24px rgba(0,212,200,0.28); }
                .bot-nav {
                  position:absolute; bottom:0; left:0; right:0; background:rgba(11,13,18,0.96);
                  backdrop-filter:blur(24px); border-top:1px solid var(--border);
                  display:flex; justify-content:space-around; padding:10px 0 18px; z-index:200;
                }
                .nav-i { display:flex; flex-direction:column; align-items:center; gap:4px; cursor:pointer; opacity:.38; transition:.2s; padding:2px 14px; }
                .nav-i.on { opacity:1; }
                .nav-i .ico { font-size:21px; }
                .nav-i .lbl { font-size:8px; font-family:var(--fm); letter-spacing:1px; text-transform:uppercase; color:var(--muted); }
                .nav-i.on .lbl { color:var(--orange); }
                .fade-up { animation:fadeUp .5s cubic-bezier(.22,1,.36,1) both; }
                @keyframes fadeUp { from { opacity:0; transform:translateY(14px); } }
                .d1{animation-delay:.05s} .d2{animation-delay:.1s} .d3{animation-delay:.15s} .d4{animation-delay:.2s} .d5{animation-delay:.25s} .d6{animation-delay:.3s}
                .ring-anim { animation:ringFill 1.8s cubic-bezier(.22,1,.36,1) .4s both; }
                @keyframes ringFill { to { stroke-dashoffset:var(--to,283); } }
                .step-dots { display:flex; gap:7px; justify-content:center; margin:6px 0 18px; }
                .dot { width:7px; height:7px; border-radius:50%; background:var(--s2); transition:.3s; }
                .dot.on { background:var(--orange); width:20px; border-radius:4px; }
                .dot.done { background:var(--orange); opacity:.4; }
                .inp-wrap { margin-bottom:14px; }
                .inp-label { font-size:11px; color:var(--sub); font-family:var(--fm); letter-spacing:1px; text-transform:uppercase; margin-bottom:7px; display:block; }
                .inp {
                  width:100%; background:var(--s2); border:1px solid var(--border2); border-radius:12px; padding:13px 16px;
                  color:var(--text); font-family:var(--fb); font-size:15px; outline:none; transition:.2s;
                }
                .inp:focus { border-color:var(--orange); background:var(--s3); }
                .inp::placeholder { color:var(--muted); }
                .score-row { display:flex; align-items:center; gap:18px; }
                .score-info { flex:1; }
                .score-title { font-family:var(--fd); font-size:20px; font-weight:800; margin-bottom:5px; }
                .score-desc { font-size:12px; color:var(--sub); line-height:1.55; }
                .grid3 { display:grid; grid-template-columns:repeat(3,1fr); gap:10px; margin-bottom:14px; }
                .mini-card { background:var(--s1); border:1px solid var(--border); border-radius:14px; padding:14px 12px; text-align:center; }
                .mini-val { font-family:var(--fd); font-size:20px; font-weight:800; line-height:1; margin-bottom:3px; }
                .mini-key { font-size:10px; color:var(--sub); line-height:1.4; }
                .alert-c { border-radius:14px; padding:14px 16px; margin-bottom:12px; display:flex; gap:12px; align-items:flex-start; }
                .alert-c.red { background:var(--r-dim); border:1px solid rgba(255,90,90,0.2); }
                .alert-c.amber { background:var(--a-dim); border:1px solid rgba(245,166,35,0.2); }
                .alert-c.green { background:var(--g-dim); border:1px solid rgba(45,224,138,0.2); }
                .alert-ico { font-size:20px; flex-shrink:0; margin-top:1px; }
                .alert-body .at { font-weight:600; font-size:13px; margin-bottom:3px; }
                .alert-body .ad { font-size:12px; color:var(--sub); line-height:1.5; }
                .stabs { display:flex; background:var(--s2); border-radius:12px; padding:4px; margin-bottom:16px; }
                .stab { flex:1; text-align:center; padding:8px 4px; border-radius:9px; font-size:12px; font-weight:600; color:var(--muted); cursor:pointer; transition:.2s; }
                .stab.on { background:var(--s1); color:var(--text); box-shadow:0 2px 10px rgba(0,0,0,.3); }
                .qr-area {
                  aspect-ratio:1; background:var(--s2); border-radius:20px; border:2px solid var(--border2);
                  position:relative; display:flex; align-items:center; justify-content:center;
                  margin:18px 0; overflow:hidden;
                }
                .scan-line {
                  position:absolute; left:16px; right:16px; height:2px;
                  background:linear-gradient(90deg, transparent, var(--teal), transparent);
                  animation:scanY 2s ease-in-out infinite; box-shadow: 0 0 12px var(--teal);
                }
                @keyframes scanY { 0%{top:16px} 50%{top:calc(100% - 18px)} 100%{top:16px} }
                .qr-corners::before,.qr-corners::after, .qr-corners2::before,.qr-corners2::after {
                  content:''; position:absolute; width:28px; height:28px; border-color:var(--teal); border-style:solid;
                }
                .qr-corners::before { top:12px; left:12px; border-width:3px 0 0 3px; border-radius:4px 0 0 0; }
                .qr-corners::after  { top:12px; right:12px; border-width:3px 3px 0 0; border-radius:0 4px 0 0; }
                .qr-corners2::before{ bottom:12px; left:12px; border-width:0 0 3px 3px; border-radius:0 0 0 4px; }
                .qr-corners2::after { bottom:12px; right:12px; border-width:0 3px 3px 0; border-radius:0 0 4px 0; }
                .qr-grid { opacity:.15; font-size:72px; line-height:1; }
                .cal-ring { width:140px; height:140px; margin:24px auto; position:relative; display:flex; align-items:center; justify-content:center; }
                .cal-svg { position:absolute; top:0; left:0; transform:rotate(-90deg); }
                .cal-stroke-bg { fill:none; stroke:var(--s2); stroke-width:8; }
                .cal-stroke { fill:none; stroke:url(#calGrad); stroke-width:8; stroke-linecap:round; stroke-dasharray:395; stroke-dashoffset:395; }
                .cal-inner { text-align:center; position:relative; z-index:1; }
                .cal-pct { font-family:var(--fd); font-size:28px; font-weight:800; color:var(--teal); }
                .cal-lbl { font-size:10px; color:var(--muted); font-family:var(--fm); letter-spacing:1px; }
                .success-ring {
                  width:120px; height:120px; margin:28px auto 18px; border-radius:50%; background:var(--g-dim);
                  border:2px solid rgba(45,224,138,0.3); display:flex; align-items:center; justify-content:center;
                  font-size:52px; animation:popIn .5s cubic-bezier(.34,1.56,.64,1) .2s both;
                }
                @keyframes popIn { from{opacity:0;transform:scale(.4)} }
                .trend-svg { width:100%; height:80px; display:block; }
                .w-section { margin-bottom:16px; }
                .w-section-head {
                  display:flex; justify-content:space-between; align-items:center; padding:14px 18px;
                  background:var(--s1); border:1px solid var(--border); border-radius:14px 14px 0 0; cursor:pointer;
                }
                .w-section-body {
                  background:var(--s2); border:1px solid var(--border); border-top:none; border-radius:0 0 14px 14px;
                  padding:16px; font-size:13px; color:var(--sub); line-height:1.65;
                }
                .w-title { font-weight:600; font-size:14px; }
                .dev-item { display:flex; gap:12px; align-items:flex-start; padding:12px 0; border-bottom:1px solid var(--border); }
                .dev-item:last-child { border-bottom:none; }
                .dev-dot { width:10px; height:10px; border-radius:50%; flex-shrink:0; margin-top:4px; }
                .dev-text { flex:1; }
                .dev-title { font-size:13px; font-weight:600; margin-bottom:2px; }
                .dev-desc { font-size:12px; color:var(--sub); line-height:1.5; }
                .dev-sd { font-family:var(--fm); font-size:10px; margin-top:4px; }
                .export-card {
                  background:linear-gradient(135deg,#131c2e,#182038); border:1px solid rgba(0,212,200,0.2);
                  border-radius:20px; padding:24px 20px; margin-bottom:14px;
                }
                .auth-btn {
                  display:flex; align-items:center; gap:14px; background:var(--s2); border:1px solid var(--border2);
                  border-radius:14px; padding:16px 18px; margin-bottom:12px; cursor:pointer; transition:.2s;
                }
                .auth-btn:hover { background:var(--s3); border-color:rgba(255,255,255,0.2); }
                .auth-ico { font-size:22px; width:36px; text-align:center; }
                .auth-text { flex:1; }
                .auth-title { font-weight:600; font-size:14px; }
                .auth-sub { font-size:12px; color:var(--muted); }
                .auth-arr { color:var(--muted); font-size:16px; }
                .spin { animation:spin 1s linear infinite; }
                @keyframes spin { to{transform:rotate(360deg)} }
                .stat-row { display:flex; justify-content:space-between; align-items:center; padding:10px 0; border-bottom:1px solid var(--border); }
                .stat-row:last-child { border-bottom:none; }
                .stat-key { font-size:13px; color:var(--sub); }
                .stat-val { font-size:14px; font-weight:600; color:var(--text); display:flex; align-items:center; gap:7px; }
                .dwi-hero { text-align:center; padding:24px 0 10px; }
                .dwi-number { font-family:var(--fd); font-size:72px; font-weight:800; line-height:1; }
                .dwi-label { font-size:13px; color:var(--sub); letter-spacing:.5px; margin-top:6px; }
                .dwi-sub { font-size:11px; color:var(--muted); margin-top:4px; font-family:var(--fm); }
                .breed-bar-wrap { margin:14px 0; }
                .breed-bar-labels { display:flex; justify-content:space-between; font-size:10px; color:var(--muted); font-family:var(--fm); margin-bottom:5px; }
                .breed-track { background:var(--s3); border-radius:99px; height:8px; position:relative; overflow:hidden; }
                .breed-fill { height:100%; border-radius:99px; background:linear-gradient(90deg,var(--orange),var(--amber)); animation:growW 1.4s cubic-bezier(.22,1,.36,1) .6s both; }
                .breed-avg-mark { position:absolute; top:0; bottom:0; width:2px; background:rgba(255,255,255,0.3); }
                @keyframes growW { from{width:0!important} }
                .glow-teal { box-shadow:0 0 0 1px rgba(0,212,200,.15),0 8px 32px rgba(0,212,200,.1); }
                .glow-orange { box-shadow:0 0 0 1px rgba(244,101,30,.15),0 8px 32px rgba(244,101,30,.1); }
            `}</style>
             <div className="enhanced-report-page">
                <div className="frame">
                    <div className="screens" id="screens">
                        {screens.map(screen => (
                             <div key={screen.id} className={`screen ${activeScreen === screen.id ? 'active' : (lastScreen === screen.id ? 'exit' : '')}`}>
                                {screen.content}
                             </div>
                        ))}
                    </div>
                </div>
             </div>
        </div>
    );
}
