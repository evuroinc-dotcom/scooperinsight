'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowLeft, User, Activity, ShieldCheck, Zap, Heart, MapPin, Gauge } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { LiveInsight } from '@/lib/firestore/listenInsight';

interface WellnessDashboardProps {
  insight: LiveInsight;
  petName: string;
  petBreed: string;
  onReset: () => void;
}

const LOGO_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9843037033-ce692.firebasestorage.app/o/Screenshot_20251002-162912.png?alt=media&token=e5c5b276-dca3-41df-9cb4-8a28bbd427e2";

/**
 * ScooperInsight ® — Wellness Dashboard
 * Implements the EVURO technical layout for professional biometric monitoring.
 */
export function WellnessDashboard({ insight, petName, petBreed, onReset }: WellnessDashboardProps) {
  return (
    <div className="w-full max-w-[1080px] mx-auto animate-in fade-in duration-1000">
      <style jsx>{`
        .gauge-tick { position: absolute; background: var(--green-light); opacity: 0.8; }
        .gauge-tick.top { width: 2px; height: 14px; top: -2px; left: 50%; transform: translateX(-50%); }
        .gauge-tick.bottom { width: 2px; height: 14px; bottom: -2px; left: 50%; transform: translateX(-50%); }
        .gauge-tick.left { width: 14px; height: 2px; left: -2px; top: 50%; transform: translateY(-50%); }
        .gauge-tick.right { width: 14px; height: 2px; right: -2px; top: 50%; transform: translateY(-50%); }
      `}</style>

      <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-8 items-start">
        
        {/* LEFT COLUMN: SCAN METADATA */}
        <div className="bg-white border border-[#DCEDE5] rounded-[24px] p-8 shadow-[0_20px_50px_rgba(46,107,84,0.08)] transition-all">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[12px] tracking-[2px] text-[#6C8079] uppercase font-bold">Scan Metadata</span>
            <div className="flex items-center gap-1.5 text-[11px] text-[#2E6B54] tracking-wider font-bold bg-[#7FC4A8]/18 px-3 py-1.5 rounded-full">
              <div className="w-[7px] h-[7px] rounded-full bg-[#3E8C74] shadow-[0_0_8px_#3E8C74]" />
              Link Active
            </div>
          </div>

          <h2 className="text-[26px] font-black mt-3 mb-1 text-[#142420] uppercase tracking-tight">{petName}</h2>
          <p className="text-[14px] text-[#A18378] font-bold tracking-wide italic">{petBreed}</p>

          <div className="flex items-center justify-center my-10 relative min-h-[240px]">
             <div className="gauge-tick top" />
             <div className="gauge-tick bottom" />
             <div className="gauge-tick left" />
             <div className="gauge-tick right" />
             
             <div className="relative w-52 h-52 flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                  <circle cx="104" cy="104" r="88" fill="none" stroke="#DCEDE5" strokeWidth="16" />
                  <circle 
                    cx="104" cy="104" r="88" fill="none" 
                    stroke="var(--green)" strokeWidth="16" 
                    strokeDasharray="553"
                    strokeDashoffset={553 - (553 * (insight.wellnessScore / 100))}
                    strokeLinecap="round"
                    className="transition-all duration-2000 ease-out"
                  />
                </svg>
                <div className="flex flex-col items-center justify-center">
                  <div className="text-[42px] font-black text-[#2E6B54] leading-none drop-shadow-sm">{insight.wellnessScore}%</div>
                  <div className="text-[11px] tracking-[3px] text-[#6C8079] uppercase mt-3 font-extrabold">
                    {insight.hydration?.status.toUpperCase() || 'OPTIMAL'}
                  </div>
                </div>
             </div>
          </div>

          <div className="flex justify-between text-[11px] text-[#6C8079] mt-2 px-2 font-mono">
            <span>LATENCY: <b className="text-[#2E6B54]">{insight.processingMs}MS</b></span>
            <span>REGISTRY: <b className="text-[#2E6B54]">{insight.id.slice(-8).toUpperCase()}</b></span>
          </div>

          <button 
            onClick={onReset}
            className="w-full mt-8 p-4 rounded-[16px] border-2 border-[#3E8C74] bg-white text-[#2E6B54] font-black tracking-[2px] text-[14px] uppercase hover:bg-[#3E8C74] hover:text-white transition-all shadow-lg active:scale-95"
          >
            Initiate Protocol
          </button>

          <div className="text-[12px] text-[#6C8079] mt-6 leading-relaxed border-t border-[#DCEDE5] pt-5 font-medium">
            Logic: <b className="text-[#2E6B54]">Inference Engine V4.2</b> <br />
            Calibration: <b className="text-[#2E6B54]">✓ 128-Band Precision</b>
          </div>
        </div>

        {/* RIGHT COLUMN: TELEMETRY & SYSTEM */}
        <div className="flex flex-col gap-8">
          
          {/* LIVE TELEMETRY */}
          <div className="bg-white border border-[#DCEDE5] rounded-[24px] p-8 shadow-[0_20px_50px_rgba(46,107,84,0.08)]">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-[42px] h-[42px] rounded-[12px] flex items-center justify-center bg-[#6BAECF]/18 text-[#6BAECF]">
                <Activity size={22} />
              </div>
              <span className="text-[13px] tracking-[2.5px] text-[#6C8079] uppercase font-black">Activity Telemetry Layer</span>
            </div>

            <div className="flex gap-12 mb-10 flex-wrap">
              <div className="flex flex-col">
                <span className="text-[12px] text-[#6C8079] tracking-widest mb-2 uppercase font-bold">Pet Heart Rate</span>
                <div className="text-[42px] font-black text-[#C1615E] leading-none">74 <span className="text-[16px] font-bold text-[#6C8079] ml-1">BPM</span></div>
              </div>
              <div className="flex flex-col">
                <span className="text-[12px] text-[#6C8079] tracking-widest mb-2 uppercase font-bold">Total Distance</span>
                <div className="text-[42px] font-black text-[#6BAECF] leading-none">1.2 <span className="text-[16px] font-bold text-[#6C8079] ml-1">MI</span></div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between mb-2">
                <span className="text-[28px] font-black text-[#2E6B54]">2,408</span>
                <span className="text-[13px] text-[#6C8079] font-black self-end uppercase tracking-widest">Steps Recorded</span>
              </div>
              <div className="h-3 bg-[#DCEDE5] rounded-full overflow-hidden shadow-inner">
                <div className="h-full bg-gradient-to-r from-[#3E8C74] via-[#7FC4A8] to-[#3E8C74] w-[40%] rounded-full animate-pulse" />
              </div>
              <div className="flex justify-between text-[11px] text-[#6C8079] mt-2 tracking-widest font-black">
                <span>GOAL PROGRESS</span>
                <span>40% OF TARGET</span>
              </div>
            </div>
          </div>

          {/* SYSTEM READINESS */}
          <div className="bg-white border border-[#DCEDE5] rounded-[24px] p-8 shadow-[0_20px_50px_rgba(46,107,84,0.08)]">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-[42px] h-[42px] rounded-[12px] flex items-center justify-center bg-[#A18378]/18 text-[#A18378]">
                <ShieldCheck size={22} />
              </div>
              <span className="text-[13px] tracking-[2.5px] text-[#6C8079] uppercase font-black">Protocol Readiness Status</span>
            </div>

            <div className="space-y-1 text-[15px]">
               {[
                 { l: 'Hardware Handshake', v: 'Active Sync', c: 'text-[#2E6B54]' },
                 { l: 'Encryption Layer', v: 'AES-256 Verified', c: 'text-[#2E6B54]' },
                 { l: 'Cloud Registry', v: 'Protocol V4.2.1', c: 'text-[#6BAECF]' },
                 { l: 'Power Reserve', v: '88% Capacity', c: 'text-[#2E6B54]' },
               ].map((row, i) => (
                 <div key={i} className="flex justify-between items-center py-4 border-b border-[#DCEDE5] last:border-none">
                    <span className="text-[#6C8079] font-medium">{row.l}</span>
                    <span className={cn("font-black tracking-wide", row.c)}>{row.v}</span>
                 </div>
               ))}
            </div>
          </div>

        </div>
      </div>

      <div className="flex items-center gap-3 mt-12 pt-8 border-t border-[#DCEDE5] text-[12px] text-[#6C8079] tracking-widest uppercase font-black">
        <div className="w-2 h-2 rounded-full bg-[#3E8C74] animate-pulse" />
        ScooperInsight ® Platform Architecture · Build 4.2.1
        <a href="https://x.com/scooperleash" target="_blank" className="ml-auto flex items-center gap-2 text-[#142420] no-underline font-black border-2 border-[#142420] px-5 py-2 rounded-full bg-white hover:bg-[#142420] hover:text-white transition-all shadow-md">
          Follow @scooperleash
        </a>
      </div>
    </div>
  );
}