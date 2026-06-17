
'use client';

import { LayoutGrid, Maximize2, Minimize2, Settings, Globe, ShieldCheck } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { useLayout } from '@/app/layout';
import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';

const LOGO_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9843037033-ce692.firebasestorage.app/o/Screenshot_20251002-162912.png?alt=media&token=e5c5b276-dca3-41df-9cb4-8a28bbd427e2";

const LogoBranding = () => (
  <div className="flex flex-col items-center">
    <div className="relative w-16 h-16 aspect-square overflow-hidden rounded-md border border-white/10 shadow-lg">
      <Image src={LOGO_URL} alt="ScooperLeash Logo" fill className="object-cover" />
    </div>
    <div className="flex flex-col items-center relative h-[60px] justify-start">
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
        <Link href="/" className="hover:opacity-80 transition-opacity">
          <LogoBranding />
        </Link>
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
                <Link href="/">Dashboard Control</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer py-3 hover:bg-white/5">
                <Link href="/gallery">Media Gallery</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer py-3 hover:bg-white/5">
                <Link href="/check-data">Live Data Sync</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer py-3 hover:bg-white/5">
                <Link href="/enhanced-report">Wellness Journal</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-white/5" />
              <DropdownMenuItem asChild className="cursor-pointer py-3 hover:bg-white/5">
                <Link href="/protocol/edge" className="flex items-center gap-2">
                  <Globe size={14} className="text-orange-400" />
                  Edge Gateway Dashboard
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer py-3 hover:bg-white/5">
                <Link href="/walker/dashboard" className="flex items-center gap-2">
                  <ShieldCheck size={14} className="text-emerald-400" />
                  Walker Operations
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-white/5" />
              <DropdownMenuItem asChild className="cursor-pointer py-3 hover:bg-white/5">
                <Link href="/settings" className="flex items-center gap-2">
                  <Settings size={14} className="text-white/40" />
                  System Settings
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer py-3 text-rose-400 hover:bg-rose-500/10">
                <Link href="/">Sign Out Session</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
