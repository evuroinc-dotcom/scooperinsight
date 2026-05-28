'use client';

import { LayoutGrid, Maximize2, Minimize2 } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { useLayout } from '@/app/layout';

const Logo = () => (
  <div className="flex flex-col items-center">
    <div className="flex items-center gap-2">
      <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center font-playfair font-bold text-slate-900 text-sm">S</div>
      <div className="font-playfair text-xl text-white font-bold tracking-tight">Scooper<span className="text-amber-500 font-normal italic">Insight</span></div>
    </div>
    <div className="flex flex-col items-center relative h-[60px] justify-start">
      {/* 10mm (40px) vertical gap between logo and Design by Maximuseneca */}
      {/* Yellow Index centered between them */}
      <span className="text-[10px] uppercase tracking-[0.2em] text-amber-400 font-bold mt-[12px] z-10">
        Daily Wellness Index
      </span>
      <span className="text-[8px] uppercase tracking-[0.3em] text-[#39FF14] font-mono absolute top-[40px] whitespace-nowrap">
        Design by Maximuseneca
      </span>
    </div>
  </div>
);

export default function Header() {
  const { mode, setMode } = useLayout();

  return (
    <header className="bg-gradient-to-b from-[#1a1f2e] to-[#0d0f14] text-gray-200 border-b border-white/5 shadow-xl sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <a href="/" className="hover:opacity-80 transition-opacity">
          <Logo />
        </a>
        <div className="flex items-center space-x-2">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setMode(mode === 'compact' ? 'full' : 'compact')}
            className="rounded-full bg-white/5 hover:bg-white/10 text-white"
            title={mode === 'compact' ? "Switch to Wide View" : "Switch to Compact View"}
          >
            {mode === 'compact' ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full bg-white/5 hover:bg-white/10 text-white">
                <LayoutGrid className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[240px] bg-[#1a1f2e] border-white/10 text-white">
              <DropdownMenuItem asChild className="cursor-pointer py-3 hover:bg-white/5">
                <a href="/">Dashboard Control</a>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer py-3 hover:bg-white/5">
                <a href="/check-data">Live Data Sync</a>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer py-3 hover:bg-white/5">
                <a href="/enhanced-report">Wellness Journal</a>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer py-3 hover:bg-white/5">
                <a href="/plans">Plans & Billing</a>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-white/5" />
              <DropdownMenuItem asChild className="cursor-pointer py-3 text-rose-400 hover:bg-rose-500/10">
                <a href="/">Sign Out Session</a>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
