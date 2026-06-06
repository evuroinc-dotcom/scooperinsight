'use client';

import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="text-center text-muted-foreground text-[9px] py-2 px-6 border-t bg-slate-50/50 mt-auto">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-0.5">
        <div className="flex flex-col items-center scale-75 origin-bottom -mb-2">
          <div className="font-playfair text-lg text-slate-900 font-bold tracking-tight leading-none">
            Scooper<span className="text-amber-500 font-normal italic">Insight</span>
          </div>
          <div className="flex flex-col items-center relative h-[45px] justify-start">
            <span className="text-[9px] uppercase tracking-[0.2em] text-amber-500 font-bold mt-[8px] z-10">
              Daily Wellness Index
            </span>
            <span className="text-[7px] uppercase tracking-[0.3em] text-[#39FF14] font-mono absolute top-[40px] whitespace-nowrap">
              Design by Maximuseneca
            </span>
          </div>
        </div>
        
        <div className="flex items-center justify-center gap-3 md:gap-6 uppercase tracking-widest font-bold mt-1 mb-1">
          <Link href="/plans" className="flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 text-amber-600 rounded-full border border-amber-500/20 hover:bg-amber-500 hover:text-white transition-all group">
            <ShieldCheck size={10} className="text-amber-500 group-hover:text-white" />
            PROTOCOL LAYER
          </Link>
          <div className="h-4 w-px bg-slate-200" />
          <Link href="/terms" className="hover:text-primary transition-colors">Legal</Link>
          <Link href="/privacy" className="hover:text-primary transition-colors">Privacy</Link>
        </div>

        <div className="font-bold uppercase tracking-widest text-slate-400 opacity-40">
          Powered by EVURO (c) 2026
        </div>
      </div>
    </footer>
  );
}
