'use client';

import { 
  LayoutGrid, 
  Maximize2, 
  Minimize2, 
  Settings, 
  ShieldCheck, 
  Cpu, 
  Eye, 
  BookOpen, 
  Activity, 
  Zap, 
  Layers, 
  FileText, 
  Database, 
  FlaskConical, 
  Play,
  Github,
  Search,
  ExternalLink,
  ClipboardList
} from 'lucide-react';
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
import SwitchAccountButton from '@/components/SwitchAccountButton';

/**
 * ScooperInsight ® — Global Sticky Header
 * The primary navigation hub for all platform layers.
 * Synchronized with ScooperLeash Wired and Biometric Attribution protocols.
 */
export default function Header() {
  const { mode, setMode } = useLayout();

  return (
    <header className="bg-gradient-to-b from-[#1a1f2e] to-[#0d0f14] text-gray-200 border-b border-white/5 shadow-2xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <Link href="/" className="hover:opacity-90 transition-opacity flex items-center">
          <BrandingBlock logoSize={14} hideSignature />
          <div className="hidden sm:block ml-4 text-left border-l border-white/10 pl-4">
             <span className="text-[10px] uppercase tracking-[0.3em] font-extrabold text-[#1a4fd6] block leading-none">ScooperInsight ®</span>
             <span className="text-[8px] uppercase tracking-[0.4em] text-[#39FF14] font-mono block mt-1 opacity-60">Technical Gateway</span>
          </div>
        </Link>
        
        <div className="flex items-center space-x-3">
          <SwitchAccountButton className="text-[11px] uppercase tracking-widest text-white/50 hover:text-white" />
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
            <DropdownMenuContent align="end" className="w-[300px] bg-[#1a1f2e] border-white/10 text-white p-2 shadow-2xl rounded-2xl max-h-[85vh] overflow-y-auto custom-scrollbar">
              <div className="px-3 py-4 border-b border-white/5 mb-2">
                 <BrandingBlock logoSize={12} />
              </div>

              {/* BIOMETRIC HUB */}
              <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">Biometric Hub</div>
              <DropdownMenuItem asChild className="cursor-pointer py-3 rounded-xl hover:bg-white/5">
                <Link href="/" className="flex items-center gap-3">
                  <Activity size={16} className="text-[#1a4fd6]" />
                  Dashboard Control
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer py-3 rounded-xl hover:bg-white/5">
                <Link href="/enhanced-report" className="flex items-center gap-3">
                  <FileText size={16} className="text-[#1a4fd6]" />
                  Wellness Journal
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer py-3 rounded-xl hover:bg-white/5">
                <Link href="/reveal" className="flex items-center gap-3">
                  <Eye size={16} className="text-[#00b4a0]" />
                  Internal Revelations
                </Link>
              </DropdownMenuItem>

              <DropdownMenuSeparator className="bg-white/5 mx-2 my-2" />

              {/* SCIENTIFIC FOUNDATION */}
              <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">Scientific Foundation</div>
              <DropdownMenuItem asChild className="cursor-pointer py-3 rounded-xl hover:bg-white/5">
                <Link href="/science" className="flex items-center gap-3">
                  <FlaskConical size={16} className="text-cyan-400" />
                  Photonics Research
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer py-3 rounded-xl hover:bg-white/5">
                <Link href="/gallery" className="flex items-center gap-3">
                  <Play size={16} className="text-amber-400" />
                  Visual Registry
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer py-3 rounded-xl hover:bg-white/5">
                <Link href="/concierge/storyboard" className="flex items-center gap-3">
                  <Layers size={16} className="text-purple-400" />
                  Concierge Logic
                </Link>
              </DropdownMenuItem>

              <DropdownMenuSeparator className="bg-white/5 mx-2 my-2" />

              {/* TECHNICAL GATEWAY */}
              <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">Technical Gateway</div>
              <DropdownMenuItem asChild className="cursor-pointer py-3 rounded-xl hover:bg-white/5">
                <Link href="/check-data" className="flex items-center gap-3">
                  <Zap size={16} className="text-[#006699]" />
                  ScooperLeash Wired
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer py-3 rounded-xl hover:bg-white/5">
                <Link href="/protocol/edge" className="flex items-center gap-3">
                  <Cpu size={16} className="text-[#006699]" />
                  Edge Telemetry
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer py-3 rounded-xl hover:bg-white/5">
                <Link href="/protocol/ledger" className="flex items-center gap-3">
                  <Database size={16} className="text-[#006699]" />
                  Identity Ledger
                </Link>
              </DropdownMenuItem>

              <DropdownMenuSeparator className="bg-white/5 mx-2 my-2" />

              {/* REGISTRY OPERATIONS */}
              <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">Registry Operations</div>
              <DropdownMenuItem asChild className="cursor-pointer py-3 rounded-xl hover:bg-white/5">
                <Link href="/walker/dashboard" className="flex items-center gap-3">
                  <ShieldCheck size={16} className="text-emerald-400" />
                  Walker Operations
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer py-3 rounded-xl hover:bg-white/5">
                <Link href="/plans" className="flex items-center gap-3">
                  <ClipboardList size={16} className="text-rose-400" />
                  Activation Layers
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer py-3 rounded-xl hover:bg-white/5">
                <Link href="/settings" className="flex items-center gap-3">
                  <Settings size={16} className="text-white/40" />
                  System Profiling
                </Link>
              </DropdownMenuItem>

              <DropdownMenuSeparator className="bg-white/5 mx-2 my-2" />

              {/* DOCUMENTATION */}
              <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">Documentation</div>
              <DropdownMenuItem asChild className="cursor-pointer py-3 rounded-xl hover:bg-white/5">
                <a href="https://github.com/evuroinc-dotcom/scooperinsight" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3">
                  <Github size={16} className="text-white/60" />
                  Official Repository
                  <ExternalLink size={10} className="ml-auto opacity-40" />
                </a>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
