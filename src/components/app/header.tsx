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
import { useLayout } from '@/components/app/LayoutProvider';
import Link from 'next/link';
import { BrandingBlock } from '@/components/app/BrandingBlock';
import { cn } from '@/lib/utils';

export default function Header() {
  const { mode, setMode } = useLayout();

  return (
    <header className="bg-gradient-to-b from-[#1a1f2e] to-[#0d0f14] text-gray-200 border-b border-white/5 shadow-xl sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="hover:opacity-80 transition-opacity">
          <BrandingBlock logoSize={16} />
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
