'use client';

import { LayoutGrid, Maximize2, Minimize2, Settings, Globe, ShieldCheck, Cpu, Eye } from 'lucide-react';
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

/**
 * ScooperInsight ® — Global Sticky Header
 * The primary navigation hub for all platform layers.
 */
export default function Header() {
  const { mode, setMode } = useLayout();

  return (
    <header className="bg-gradient-to-b from-[#1a1f2e] to-[#0d0f14] text-gray-200 border-b border-white/5 shadow-2xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <Link href="/" className="hover:opacity-90 transition-opacity flex items-center">
          <BrandingBlock logoSize={14} hideSignature />
          <div className="hidden sm:block ml-4 text-left border-l border-white/10 pl-4">
             <span className="text-[10px] uppercase tracking-[0.3em] font-extrabold text-burgundy block leading-none">ScooperInsight ®</span>
             <span className="text-[8px] uppercase tracking-[0.4em] text-[#39FF14] font-mono block mt-1 opacity-60">Technical Gateway</span>
          </div>
        </Link>
        
        <div className="flex items-center space-x-3">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setMode(mode === 'compact' ? 'full' : 'compact')}
            className="rounded-full bg-white/5 hover:bg-white/10 text-white transition-all"
            title={mode === 'compact' ? "Switch to Wide View" : "Switch to Compact View"}
          >
            {mode === 'compact' ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full bg-white/5 hover:bg-white/10 text-white shadow-lg">
                <LayoutGrid className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[280px] bg-[#1a1f2e] border-white/10 text-white p-2 shadow-2xl rounded-2xl">
              <div className="px-3 py-4 border-b border-white/5 mb-2">
                 <BrandingBlock logoSize={12} />
              </div>
              <DropdownMenuItem asChild className="cursor-pointer py-3 rounded-xl hover:bg-white/5">
                <Link href="/">Dashboard Control</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer py-3 rounded-xl hover:bg-white/5">
                <Link href="/reveal" className="flex items-center gap-3">
                  <Eye size={16} className="text-[#00b4a0]" />
                  What the Walk Reveals
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer py-3 rounded-xl hover:bg-white/5">
                <Link href="/gallery">Media</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer py-3 rounded-xl hover:bg-white/5">
                <Link href="/check-data">Hardware connectivity</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer py-3 rounded-xl hover:bg-white/5">
                <Link href="/enhanced-report">Wellness Journal</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-white/5 mx-2" />
              <DropdownMenuItem asChild className="cursor-pointer py-3 rounded-xl hover:bg-white/5">
                <Link href="/protocol/edge" className="flex items-center gap-3">
                  <Cpu size={16} className="text-cyan-400" />
                  Evuro™ Technical Details
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer py-3 rounded-xl hover:bg-white/5">
                <Link href="/walker/dashboard" className="flex items-center gap-3">
                  <ShieldCheck size={16} className="text-emerald-400" />
                  Walker Operations
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-white/5 mx-2" />
              <DropdownMenuItem asChild className="cursor-pointer py-3 rounded-xl hover:bg-white/5">
                <Link href="/settings" className="flex items-center gap-3">
                  <Settings size={16} className="text-white/40" />
                  System Settings
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
