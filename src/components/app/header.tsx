
'use client';

import { LayoutGrid } from 'lucide-react';
import Link from 'next/navigation';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';

const Logo = () => (
  <div className="flex flex-col items-center">
    <svg width="120" height="40" viewBox="0 0 250 80" className="text-white" fill="currentColor">
      <text x="10" y="55" fontFamily="serif" fontSize="35" fontWeight="bold" letterSpacing="1">
        <tspan>E</tspan><tspan>V</tspan><tspan>U</tspan><tspan>R</tspan><tspan>O</tspan>
      </text>
      <line x1="10" y1="65" x2="140" y2="65" stroke="currentColor" strokeWidth="1" />
    </svg>
    <div className="flex flex-col items-center" style={{ marginTop: '20px' }}>
      <span className="text-[9px] uppercase tracking-[0.2em] text-amber-400 font-bold">
        Daily Wellness Index
      </span>
      <span className="text-[7px] uppercase tracking-[0.2em] text-[#39FF14] mt-[20px] font-mono">
        Design by Maximuseneca
      </span>
    </div>
  </div>
);

export default function Header() {
  return (
    <header className="bg-gradient-to-b from-[#1a1f2e] to-[#0d0f14] text-gray-200 border-b border-white/5 shadow-xl sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="/" className="hover:opacity-80 transition-opacity">
          <Logo />
        </a>
        <div className="flex items-center space-x-6">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-mono uppercase tracking-widest text-cyan-400/80">Active Device</p>
            <p className="text-sm font-bold text-white">Omaxy NIR BLE</p>
          </div>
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
