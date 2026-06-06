'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="text-center text-muted-foreground text-[10px] py-3 px-6 border-t bg-slate-50/50 mt-auto">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-1">
        <div className="flex flex-col items-center scale-90 origin-bottom">
          <div className="font-playfair text-lg text-slate-900 font-bold tracking-tight leading-none">
            Scooper<span className="text-amber-500 font-normal italic">Insight</span>
          </div>
          <div className="flex flex-col items-center relative h-[50px] justify-start">
            <span className="text-[9px] uppercase tracking-[0.2em] text-amber-500 font-bold mt-[10px] z-10">
              Daily Wellness Index
            </span>
            <span className="text-[7px] uppercase tracking-[0.3em] text-[#39FF14] font-mono absolute top-[40px] whitespace-nowrap">
              Design by Maximuseneca
            </span>
          </div>
        </div>
        
        <div className="font-bold uppercase tracking-widest text-slate-400 mt-0.5 opacity-60">
          Powered by EVURO (c) 2026
        </div>

        <div className="flex flex-wrap justify-center items-center gap-2 md:gap-4 uppercase tracking-widest font-medium opacity-80 mt-1">
          <Link href="/" className="hover:text-primary transition-colors">© 2026 ScooperInsight</Link>
          <span className="text-gray-300">|</span>
          <Link href="/plans" className="hover:text-primary transition-colors font-bold text-amber-600">Protocol Layer</Link>
          <span className="text-gray-300">|</span>
          <Link href="/terms" className="hover:text-primary transition-colors">Legal & IP</Link>
          <span className="text-gray-300">|</span>
          <Link href="/privacy" className="hover:text-primary transition-colors">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
