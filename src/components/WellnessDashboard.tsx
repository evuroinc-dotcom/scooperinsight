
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

export function WellnessDashboard({ insight, petName, petBreed, onReset }: WellnessDashboardProps) {
  return (
    <div className="w-full max-w-[1080px] mx-auto animate-in fade-in duration-700">
      <style jsx>{`
        .gauge-tick { position: absolute; background: var(--green-light); opacity: 0.8; }
        .gauge-tick.top { width: 2px; height: 14px; top: -2px; left: 50%; transform: translateX(-50%); }
        .gauge-tick.bottom { width: 2px; height: 14px; bottom: -2px; left: 50%; transform: translateX(-50%); }
        .gauge-tick.left { width: 14px; height: 2px; left: -2px; top: 50%; transform: translateY(-50%); }
        .gauge-tick.right { width: 14px; height: 2px; right: -2px; top: 50%; transform: translateY(-50%); }
      `}</style>

      <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-8 items-start">
        
        {/* LEFT COLUMN: SCAN METADATA */}
        <div className="bg-white border border-[#DCEDE5] rounded-[18px] p-7 shadow-[0_2px_12px_rgba(46,107,84,0.06)]">
          <div className="flex justify-between items-start mb-1.5">
            <span className="text-[12px] tracking-[2px] text-[#6C8079] uppercase font-bold">Scan Metadata</span>
            <div className="flex items-center gap-1.5 text-[11px] text-[#2E6B54] tracking-wider font-bold bg-[#7FC4A8]/18 px-3 py-1.5 rounded-full">
              <div className="w-[7px] h-[7px] rounded-full bg-[#3E8C74] shadow-[0_0_6px_#3E8C74]" />
              Sync Active
            </div>
          </div>

          <h2 className="text-[22px] font-extrabold mt-2.5 mb-0.5 text-[#142420] uppercase">{petName}</h2>
          <p className="text-[14px] text-[#A18378] font-semibold">{petBreed}</p>

          <div className="flex items-center justify-center my-6 relative min-h-[220px]">
             <div className="gauge-tick top" />
             <div className="gauge-tick bottom" />
             <div className="gauge-tick left" />
             <div className="gauge-tick right" />
             
             <div className="relative w-48 h-48 flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                  <circle cx="96" cy="96" r="80" fill="none" stroke="#DCEDE5" strokeWidth="12" />
                  <circle 
                    cx="96" cy="96" r="80" fill="none" 
                    stroke="var(--green)" strokeWidth="12" 
                    strokeDasharray="502"
                    strokeDashoffset={502 - (502 * (insight.wellnessScore / 100))}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                <div className="flex flex-col items-center justify-center">
                  <div className="text-[32px] font-extrabold text-[#2E6B54] leading-none">{insight.wellnessScore}%</div>
                  <div className="text-[11px] tracking-[2px] text-[#6C8079] uppercase mt-2 font-bold">
                    {insight.hydration?.status.toUpperCase() || 'SYNCED'}
                  </div>
                </div>
             </div>
          </div>

          <div className="flex justify-between text-[11px] text-[#6C8079] mt-1 px-1">
            <span>Latency: <b className="text-[#2E6B54]">{insight.processingMs}ms</b></span>
            <span>Registry: <b className="text-[#2E6B54]">{insight.id.slice(-8).toUpperCase()}</b></span>
          </div>

          <button 
            onClick={onReset}
            className="w-full mt-5 p-3.5 rounded-[12px] border border-[#3E8C74] bg-white text-[#2E6B54] font-extrabold tracking-[1.5px] text-[13px] uppercase hover:bg-[#3E8C74] hover:text-white transition-all"
          >
            Initiate New Scan
          </button>

          <div className="text-[12px] text-[#6C8079] mt-3.5 leading-relaxed border-t border-[#DCEDE5] pt-3.5">
            Model: <b className="text-[#2E6B54]">{insight.modelVersion}</b> <br />
            Calibration: <b className="text-[#2E6B54]">✓ 128-Band Verified</b>
          </div>
        </div>

        {/* RIGHT COLUMN: TELEMETRY & SYSTEM */}
        <div className="flex flex-col gap-6">
          
          {/* LIVE TELEMETRY */}
          <div className="bg-white border border-[#DCEDE5] rounded-[18px] p-7 shadow-[0_2px_12px_rgba(46,107,84,0.06)]">
            <div className="flex items-center gap-2.5 mb-5.5">
              <div className="w-[34px] h-[34px] rounded-[10px] flex items-center justify-center bg-[#6BAECF]/18 text-[#6BAECF]">
                <Activity size={18} />
              </div>
              <span className="text-[12px] tracking-[2px] text-[#6C8079] uppercase font-bold">Walker Activity Telemetry</span>
            </div>

            <div className="flex gap-10 mb-6.5 flex-wrap">
              <div className="flex flex-col">
                <span className="text-[12px] text-[#6C8079] tracking-widest mb-1.5 uppercase">Heart Rate</span>
                <div className="text-[34px] font-extrabold text-[#C1615E]">74 <span className="text-[14px] font-semibold text-[#6C8079] ml-1">BPM</span></div>
              </div>
              <div className="flex flex-col">
                <span className="text-[12px] text-[#6C8079] tracking-widest mb-1.5 uppercase">Distance</span>
                <div className="text-[34px] font-extrabold text-[#6BAECF]">1.2 <span className="text-[14px] font-semibold text-[#6C8079] ml-1">MI</span></div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between mb-2">
                <span className="text-[24px] font-extrabold text-[#2E6B54]">2,408</span>
                <span className="text-[12px] text-[#6C8079] font-bold self-end uppercase">Steps</span>
              </div>
              <div className="h-2 bg-[#DCEDE5] rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#3E8C74] to-[#7FC4A8] w-[40%] rounded-full" />
              </div>
              <div className="flex justify-between text-[11px] text-[#6C8079] mt-1.5 tracking-wider">
                <span>Walk Goal</span>
                <span>40% Completed</span>
              </div>
            </div>
          </div>

          {/* SYSTEM READINESS */}
          <div className="bg-white border border-[#DCEDE5] rounded-[18px] p-7 shadow-[0_2px_12px_rgba(46,107,84,0.06)]">
            <div className="flex items-center gap-2.5 mb-5.5">
              <div className="w-[34px] h-[34px] rounded-[10px] flex items-center justify-center bg-[#A18378]/18 text-[#A18378]">
                <ShieldCheck size={18} />
              </div>
              <span className="text-[12px] tracking-[2px] text-[#6C8079] uppercase font-bold">System Readiness Protocol</span>
            </div>

            <div className="space-y-0 text-[14px]">
               {[
                 { l: 'Hardware Link', v: 'Active Connection', c: 'text-[#2E6B54]' },
                 { l: 'Cloud Sync', v: 'Verified V4.0.2', c: 'text-[#2E6B54]' },
                 { l: 'Security Layer', v: 'Encrypted End-to-End', c: 'text-[#6BAECF]' },
                 { l: 'Battery Reserve', v: '88% Remaining', c: 'text-[#2E6B54]' },
               ].map((row, i) => (
                 <div key={i} className="flex justify-between items-center py-3.5 border-b border-[#DCEDE5] last:border-none">
                    <span className="text-[#6C8079]">{row.l}</span>
                    <span className={cn("font-bold", row.c)}>{row.v}</span>
                 </div>
               ))}
            </div>
          </div>

        </div>
      </div>

      <div className="flex items-center gap-2.5 mt-10 pt-6 border-t border-[#DCEDE5] text-[11px] text-[#6C8079] tracking-wider uppercase font-bold">
        <div className="w-1.5 h-1.5 rounded-full bg-[#3E8C74]" />
        ScooperInsight Technical Dashboard · V4.0.2
        <a href="https://x.com/scooperleash" target="_blank" className="ml-auto flex items-center gap-1.5 text-[#142420] no-underline font-extrabold border border-[#DCEDE5] px-3.5 py-1.5 rounded-full bg-white hover:bg-[#142420] hover:text-white transition-all">
          Follow @scooperleash
        </a>
      </div>
    </div>
  );
}
