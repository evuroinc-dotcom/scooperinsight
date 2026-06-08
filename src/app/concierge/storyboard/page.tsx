'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const LOGO_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9843037033-ce692.firebasestorage.app/o/Screenshot_20251002-162912.png?alt=media&token=e5c5b276-dca3-41df-9cb4-8a28bbd427e2";

const BrandingBlock = ({ className }: { className?: string }) => (
  <div className={cn("flex flex-col items-center", className)}>
    <div className="relative w-16 h-16">
      <Image src={LOGO_URL} alt="ScooperLeash Logo" fill className="object-contain" />
    </div>
    <div className="flex flex-col items-center relative h-[60px] w-full">
      <span className="text-[10px] uppercase tracking-[0.2em] text-amber-500 font-bold absolute top-[12px] whitespace-nowrap">
        Daily Wellness Index
      </span>
      <span className="text-[8px] uppercase tracking-[0.3em] text-[#39FF14] font-mono absolute top-[40px] whitespace-nowrap">
        Design by Maximuseneca
      </span>
    </div>
  </div>
);

export default function ConciergeStoryboardPage() {
  return (
    <div className="min-h-screen bg-[#f5ede0] text-[#2c1a0e] font-syne relative overflow-x-hidden selection:bg-[#007a8a]/20">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=DM+Mono:wght@400;500&family=Syne:wght@400;700;800&display=swap');
        
        .font-cormorant { font-family: 'Cormorant Garamond', serif; }
        .font-dm-mono { font-family: 'DM Mono', monospace; }

        @keyframes ring-pulse {
          0%   { transform: scale(0.8); opacity: 0.4; }
          100% { transform: scale(1.3); opacity: 0; }
        }

        @keyframes pulse-red {
          0%, 100% { border-color: #d4a090; }
          50%       { border-color: #c0392b; }
        }

        .animate-ring-pulse { animation: ring-pulse 2s ease-out infinite; }
        .animate-pulse-red { animation: pulse-red 2s infinite; }
      `}</style>

      {/* HEADER */}
      <header className="px-10 pt-16 pb-10 border-b border-[#e0cdb8] relative overflow-hidden bg-white/20 backdrop-blur-sm">
        <Link href="/" className="absolute top-6 left-10 text-[#007a8a] hover:opacity-70 transition-opacity flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
           <ArrowLeft size={14} /> Dashboard
        </Link>
        
        <div className="absolute top-[-100px] right-[-100px] w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,#007a8a18_0%,transparent_65%)] pointer-events-none" />
        
        <div className="flex items-center gap-4 text-[#007a8a] text-[11px] font-dm-mono uppercase tracking-[0.25em] mb-4">
          <div className="w-8 h-px bg-[#007a8a]" />
          EVURO · Concierge System · Storyboard
        </div>
        
        <h1 className="font-cormorant text-5xl md:text-7xl font-bold leading-[1.1] mb-3">
          From Request<br/>to <em className="italic text-[#007a8a] not-italic">Dispatch</em>
        </h1>
        <p className="font-dm-mono text-sm text-[#9a8070] tracking-wide">
          5 actors · 12 frames · zero phone calls
        </p>
      </header>

      {/* LEGEND */}
      <div className="px-10 py-6 border-b border-[#e0cdb8] flex flex-wrap gap-8 bg-white/10">
        {[
          { label: 'Resident', color: '#8bc34a' },
          { label: 'EVURO System', color: '#007a8a' },
          { label: 'Concierge', color: '#9a6f2e' },
          { label: 'Walker', color: '#e040fb' },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2 font-dm-mono text-[11px] text-[#b8a090] tracking-widest uppercase">
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
            {item.label}
          </div>
        ))}
      </div>

      {/* STORYBOARD GRID */}
      <main className="p-10 space-y-0">
        
        <div className="flex items-center gap-4 py-8">
           <span className="font-dm-mono text-[10px] text-[#9a8070] uppercase tracking-[0.3em] whitespace-nowrap">Act I — The Request</span>
           <div className="h-px flex-1 bg-[#e0cdb8]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[2px]">
          
          {/* FRAME 01 */}
          <div className="relative bg-[#fdf6ee] border border-[#e0cdb8] group hover:border-[#007a8a] transition-all hover:-translate-y-1 hover:z-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="absolute top-3 left-3 font-dm-mono text-[10px] text-[#9a8070]">01</div>
            <div className="absolute top-3 right-3 px-2 py-1 border border-[#8bc34a] bg-[#8bc34a]/10 text-[#8bc34a] text-[9px] font-dm-mono uppercase tracking-widest rounded-full">Resident</div>
            
            <div className="mx-4 mt-12 bg-[#fff8f0] rounded-t-2xl border border-[#ddd0c0] min-h-[220px] overflow-hidden">
               <div className="h-7 bg-[#f0e4d4] border-b border-[#ddd0c0] flex items-center px-3 gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#c8b8a8]" />
                  <div className="w-1.5 h-1.5 rounded-full bg-[#c8b8a8]" />
                  <div className="w-1.5 h-1.5 rounded-full bg-[#c8b8a8]" />
                  <span className="font-dm-mono text-[8px] text-[#b8a090] ml-2">evurodogpark.us/concierge</span>
               </div>
               <div className="p-4 space-y-3">
                  <div className="text-sm font-extrabold">Need a Pet Sitter?</div>
                  <div className="font-dm-mono text-[9px] text-[#b8a090]">Concierge Services · The Meridian</div>
                  <div className="h-px bg-[#e0cdb8]" />
                  <div className="space-y-1">
                    <span className="text-[8px] font-dm-mono uppercase tracking-widest text-[#b8a090]">Your Unit</span>
                    <div className="p-2 border border-[#d0bfae] rounded bg-[#fff8f0] font-dm-mono text-[9px]">14B</div>
                  </div>
                  <div className="space-y-2">
                    <span className="text-[8px] font-dm-mono uppercase tracking-widest text-[#b8a090]">Pet Type</span>
                    <div className="flex gap-1.5">
                      <span className="px-2 py-1 border border-[#007a8a] bg-[#e8f5f7] text-[#007a8a] rounded-full text-[8px] font-dm-mono">🐕 Dog</span>
                      <span className="px-2 py-1 border border-[#d0bfae] text-[#9a8070] rounded-full text-[8px] font-dm-mono">🐈 Cat</span>
                    </div>
                  </div>
                  <div className="p-2 border border-[#d0bfae] rounded bg-[#fff8f0] font-dm-mono text-[9px] text-[#6b5040]">Biscuit · 1 dog</div>
               </div>
            </div>
            
            <div className="p-4 bg-[#fdf6ee]">
               <div className="text-sm font-bold mb-1">Resident opens Concierge tab</div>
               <div className="font-dm-mono text-[10px] text-[#9a8070] leading-relaxed">
                  Selects pet type, enters unit number and pet name. No browsing, no searching.
               </div>
            </div>
          </div>

          {/* FRAME 02 */}
          <div className="relative bg-[#fdf6ee] border border-[#e0cdb8] group hover:border-[#007a8a] transition-all hover:-translate-y-1 hover:z-10 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-150">
            <div className="absolute top-3 left-3 font-dm-mono text-[10px] text-[#9a8070]">02</div>
            <div className="absolute top-3 right-3 px-2 py-1 border border-[#8bc34a] bg-[#8bc34a]/10 text-[#8bc34a] text-[9px] font-dm-mono uppercase tracking-widest rounded-full">Resident</div>
            
            <div className="mx-4 mt-12 bg-[#fff8f0] rounded-t-2xl border border-[#ddd0c0] min-h-[220px] overflow-hidden">
               <div className="h-7 bg-[#f0e4d4] border-b border-[#ddd0c0] flex items-center px-3 gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#c8b8a8]" />
                  <div className="w-1.5 h-1.5 rounded-full bg-[#c8b8a8]" />
                  <div className="w-1.5 h-1.5 rounded-full bg-[#c8b8a8]" />
                  <span className="font-dm-mono text-[8px] text-[#b8a090] ml-2">evurodogpark.us/concierge/request</span>
               </div>
               <div className="p-4 space-y-3">
                  <div className="text-[8px] font-dm-mono uppercase tracking-widest text-[#b8a090]">Service Needed</div>
                  <div className="flex gap-1.5">
                    <span className="px-2 py-1 border border-[#d0bfae] text-[#9a8070] rounded-full text-[8px] font-dm-mono">🏠 Drop-in</span>
                    <span className="px-2 py-1 border border-[#007a8a] bg-[#e8f5f7] text-[#007a8a] rounded-full text-[8px] font-dm-mono">🦮 Walk</span>
                  </div>
                  <div className="text-[8px] font-dm-mono uppercase tracking-widest text-[#b8a090]">When</div>
                  <div className="p-2 border border-[#c0392b] bg-[#fdf0ee] rounded-lg animate-pulse-red">
                    <div className="text-[10px] font-bold text-[#2c1a0e]">⚡ Right Now</div>
                    <div className="font-dm-mono text-[8px] text-[#9a8070]">Emergency request · highest priority</div>
                  </div>
                  <div className="flex gap-1.5">
                    <span className="px-2 py-1 border border-[#d0bfae] text-[#9a8070] rounded-full text-[8px] font-dm-mono">📅 Today</span>
                    <span className="px-2 py-1 border border-[#d0bfae] text-[#9a8070] rounded-full text-[8px] font-dm-mono">🗓 Schedule</span>
                  </div>
                  <div className="p-2 border border-[#d0bfae] rounded bg-[#fff8f0] font-dm-mono text-[9px] text-[#6b5040]">Late meeting, need 30min walk ASAP</div>
               </div>
            </div>
            
            <div className="p-4 bg-[#fdf6ee]">
               <div className="text-sm font-bold mb-1">Picks service + urgency</div>
               <div className="font-dm-mono text-[10px] text-[#9a8070] leading-relaxed">
                  Taps "Right Now" — system flags as emergency priority. Adds quick note.
               </div>
            </div>
          </div>

          {/* FRAME 03 */}
          <div className="relative bg-[#fdf6ee] border border-[#e0cdb8] group hover:border-[#007a8a] transition-all hover:-translate-y-1 hover:z-10 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
            <div className="absolute top-3 left-3 font-dm-mono text-[10px] text-[#9a8070]">03</div>
            <div className="absolute top-3 right-3 px-2 py-1 border border-[#8bc34a] bg-[#8bc34a]/10 text-[#8bc34a] text-[9px] font-dm-mono uppercase tracking-widest rounded-full">Resident</div>
            
            <div className="mx-4 mt-12 bg-[#fff8f0] rounded-t-2xl border border-[#ddd0c0] min-h-[220px] overflow-hidden flex flex-col items-center justify-center text-center p-6">
               <div className="text-4xl mb-2">🐾</div>
               <div className="text-sm font-extrabold mb-1">Request Sent</div>
               <div className="font-dm-mono text-[9px] text-[#9a8070] leading-relaxed">
                  Your concierge has been notified.<br/>A walker will be confirmed<br/>within minutes.
               </div>
               <div className="mt-4 px-4 py-2 bg-[#007a8a] text-white text-[9px] font-bold rounded-full uppercase tracking-widest">Back to Home</div>
            </div>
            
            <div className="p-4 bg-[#fdf6ee]">
               <div className="text-sm font-bold mb-1">One tap — request submitted</div>
               <div className="font-dm-mono text-[10px] text-[#9a8070] leading-relaxed">
                  Resident is done. Everything else is invisible to them. System takes over.
               </div>
            </div>
          </div>

        </div>

        {/* CONNECTOR */}
        <div className="py-6 flex items-center justify-center gap-4">
           <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#007a8a] to-transparent" />
           <span className="font-dm-mono text-[10px] text-[#007a8a] uppercase tracking-[0.15em] whitespace-nowrap">▼ API fires · worker launches</span>
           <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#007a8a] to-transparent" />
        </div>

        <div className="flex items-center gap-4 py-8">
           <span className="font-dm-mono text-[10px] text-[#9a8070] uppercase tracking-[0.3em] whitespace-nowrap italic">Next Sequence: System Orchestration</span>
           <div className="h-px flex-1 bg-[#e0cdb8]" />
        </div>

        {/* BRANDING BLOCK */}
        <div className="pt-20">
          <BrandingBlock className="opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700" />
          <div className="text-center mt-12 font-dm-mono text-[10px] text-[#9a8070] tracking-[0.2em] uppercase">
            © 2026 EVURO INC · ARCHIVAL_PROTO_V4
          </div>
        </div>

      </main>
    </div>
  );
}
