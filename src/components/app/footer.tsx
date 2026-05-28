
'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="text-center text-muted-foreground text-sm p-8 border-t bg-slate-50/50">
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-6">
        <div className="flex flex-col items-center">
          <div className="font-playfair text-lg text-slate-900 font-bold mb-4">Scooper<span>Insight</span></div>
          <div className="flex flex-col items-center">
            <span className="text-[8px] uppercase tracking-[0.2em] text-amber-500 font-bold">Daily Wellness Index</span>
            <span className="text-[7px] uppercase tracking-[0.3em] text-[#39FF14] mt-[20px] font-mono">Design by Maximuseneca</span>
          </div>
        </div>
        <div className="flex justify-center items-center space-x-2 md:space-x-4 text-[10px] uppercase tracking-widest font-medium">
          <Link href="/" className="hover:text-primary transition-colors">© 2025 ScooperInsight</Link>
          <span className="text-gray-300">|</span>
          <Link href="/terms" className="hover:text-primary transition-colors">Legal & IP Statement</Link>
          <span className="text-gray-300">|</span>
          <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Statement</Link>
        </div>
      </div>
    </footer>
  );
}
