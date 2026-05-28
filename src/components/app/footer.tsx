
'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="text-center text-muted-foreground text-sm p-8 border-t bg-slate-50/50 mt-auto">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-6">
        <div className="flex flex-col items-center">
          <div className="font-playfair text-xl text-slate-900 font-bold tracking-tight">Scooper<span className="text-amber-500 font-normal italic">Insight</span></div>
          <div className="flex flex-col items-center relative h-[60px] justify-start">
            <span className="text-[10px] uppercase tracking-[0.2em] text-amber-500 font-bold mt-[12px] z-10">Daily Wellness Index</span>
            <span className="text-[8px] uppercase tracking-[0.3em] text-[#39FF14] font-mono absolute top-[40px] whitespace-nowrap">Design by Maximuseneca</span>
          </div>
        </div>
        
        <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mt-4">
          Powered by EVURO (c) 2026
        </div>

        <div className="flex justify-center items-center space-x-2 md:space-x-4 text-[10px] uppercase tracking-widest font-medium">
          <Link href="/" className="hover:text-primary transition-colors">© 2026 ScooperInsight</Link>
          <span className="text-gray-300">|</span>
          <Link href="/terms" className="hover:text-primary transition-colors">Legal & IP Statement</Link>
          <span className="text-gray-300">|</span>
          <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Statement</Link>
        </div>
      </div>
    </footer>
  );
}
