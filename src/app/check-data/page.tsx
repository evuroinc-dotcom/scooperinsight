
'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ScooperHydration from '@/components/app/ScooperHydration';
import { ArrowLeft, User, Activity, Zap } from 'lucide-react';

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
                  --neon-green: #39FF14;
              }
              .check-data-page-wrapper {
                  background: var(--bg);
                  min-height: 100vh;
                  font-family: 'DM Sans', sans-serif;
                  overflow-x: hidden;
                  color: var(--text);
                  padding-bottom: 60px;
              }

              .sci-nav {
                display: flex; align-items: center; justify-content: space-between;
                padding: 20px 24px; border-bottom: 1px solid rgba(255,255,255,0.05);
                background: rgba(4,6,13,0.8); backdrop-filter: blur(10px);
                position: sticky; top: 0; z-index: 100;
              }
              .sci-brand { font-family: 'Exo 2', sans-serif; font-weight: 900; letter-spacing: 4px; color: #fff; text-decoration: none; }
              
              .sync-layout {
                max-width: 1200px; margin: 0 auto; padding: 40px 24px;
                display: grid; grid-template-columns: 1fr 340px; gap: 40px;
              }

              .telemetry-column { display: flex; flex-direction: column; gap: 24px; }
              
              .telemetry-card {
                background: rgba(30,35,60,0.2); border: 1px solid rgba(255,255,255,0.08);
                border-radius: 24px; padding: 24px;
              }
              .tc-header { display: flex; align-items: center; gap: 12px; margin-bottom: 20px; }
              .tc-icon { width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: rgba(0,229,255,0.1); color: var(--aqua); }
              .tc-title { font-family: 'Space Mono', monospace; font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: rgba(255,255,255,0.4); }

              .walker-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
              .ws-item { display: flex; flex-direction: column; gap: 4px; }
              .ws-label { font-size: 10px; color: rgba(255,255,255,0.3); text-transform: uppercase; letter-spacing: 1px; }
              .ws-val { font-family: 'Exo 2', sans-serif; font-size: 32px; font-weight: 700; color: #ff6b6b; }
              .ws-unit { font-size: 10px; color: rgba(255,120,120,0.5); font-family: 'Space Mono', monospace; }

              .steps-viz { margin-top: 20px; }
              .steps-bar { height: 6px; background: rgba(255,255,255,0.05); border-radius: 10px; overflow: hidden; position: relative; }
              .steps-fill { height: 100%; background: linear-gradient(90deg, #ff6b6b, #ff9f43); transition: width 1s ease; }
              .steps-labels { display: flex; justify-content: space-between; font-size: 9px; color: rgba(255,255,255,0.2); margin-top: 6px; font-family: 'Space Mono', monospace; }

              @media (max-width: 900px) {
                .sync-layout { grid-template-columns: 1fr; }
                .pet-module { order: -1; }
              }
            `}</style>

            <nav className="sci-nav">
              <div className="flex flex-col items-center">
                <Link href="/" className="sci-brand">SCOOPERINSIGHT</Link>
                <div className="flex flex-col items-center" style={{ marginTop: '20px' }}>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-amber-400 font-bold">Daily Wellness Index</span>
                  <span className="text-[7px] uppercase tracking-[0.3em] text-[#39FF14] mt-[20px] font-mono">Design by Maximuseneca</span>
                </div>
              </div>
              <Link href="/" className="flex items-center gap-2 text-xs text-white/40 hover:text-white transition-colors">
                <ArrowLeft size={14} /> Back to Dashboard
              </Link>
            </nav>

            <div className="relative w-full h-[33vh] border-b border-white/10 overflow-hidden">
                <Image 
                    src="https://firebasestorage.googleapis.com/v0/b/studio-9893300227-892de.firebasestorage.app/o/1769975684753.jpg?alt=media&token=871ef6fc-804b-4f0f-a33e-c9b014f52dea" 
                    alt="ScooperInsight Premium Hardware" 
                    fill 
                    className="object-cover"
                    priority
                />
            </div>

            <main className="sync-layout">
                <div className="telemetry-column">
                    <div className="telemetry-card">
                        <div className="tc-header">
                            <div className="tc-icon"><User size={16} /></div>
                            <h3 className="tc-title">Walker Telemetry</h3>
                        </div>
                        <div className="walker-stats">
                            <div className="ws-item">
                                <span className="ws-label">Heart Rate</span>
                                <div className="flex items-baseline gap-2">
                                    <span className="ws-val">{bpm}</span>
                                    <span className="ws-unit">BPM</span>
                                </div>
                            </div>
                            <div className="ws-item">
                                <span className="ws-label">Distance</span>
                                <div className="flex items-baseline gap-2">
                                    <span className="ws-val" style={{color:'#00e5ff'}}>2.4</span>
                                    <span className="ws-unit" style={{color:'#00e5ff'}}>KM</span>
                                </div>
                            </div>
                        </div>
                        <div className="steps-viz">
                            <div className="flex justify-between items-baseline mb-2">
                                <span className="ws-label">Daily Steps</span>
                                <span className="ws-val text-sm" style={{color:'#ff9f43', fontSize: 18}}>{new Intl.NumberFormat().format(steps)}</span>
                            </div>
                            <div className="steps-bar">
                                <div className="steps-fill" style={{ width: `${stepsPercentage}%` }}></div>
                            </div>
                            <div className="steps-labels">
                                <span>0</span>
                                <span>GOAL: 8,000</span>
                            </div>
                        </div>
                    </div>

                    <div className="telemetry-card" style={{ flex: 1 }}>
                        <div className="tc-header">
                            <div className="tc-icon" style={{background:'rgba(168,85,247,0.1)', color:'#a855f7'}}><Zap size={16} /></div>
                            <h3 className="tc-title">System Status</h3>
                        </div>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center py-3 border-b border-white/5">
                                <span className="text-xs text-white/60">BLE Signal Strength</span>
                                <span className="text-xs font-mono text-green-400">-42 dBm (Excellent)</span>
                            </div>
                            <div className="flex justify-between items-center py-3 border-b border-white/5">
                                <span className="text-xs text-white/60">NIR Sensor Calibration</span>
                                <span className="text-xs font-mono text-cyan-400">NOMINAL</span>
                            </div>
                            <div className="flex justify-between items-center py-3">
                                <span className="text-xs text-white/60">Cloud Sync Latency</span>
                                <span className="text-xs font-mono text-white/40">12ms</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="pet-module">
                    <ScooperHydration />
                </div>
            </main>
        </div>
    );
}
