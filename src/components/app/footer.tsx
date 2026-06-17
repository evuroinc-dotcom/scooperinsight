
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ShieldCheck, Cpu, Terminal, Activity, Network, ChevronUp, Database } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

const LOGO_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9843037033-ce692.firebasestorage.app/o/Screenshot_20251002-162912.png?alt=media&token=e5c5b276-dca3-41df-9cb4-8a28bbd427e2";

const TechnicalSpecContent = () => (
  <div className="p-4 w-[320px] sm:w-[400px] space-y-4 font-mono text-left">
    <div className="flex flex-col gap-1">
      <span className="text-[8px] uppercase tracking-[0.3em] text-slate-400">Internal Documentation — Protocol V4.0</span>
      <h3 className="text-xs font-bold text-slate-900 flex items-center gap-2">
        <Cpu size={12} className="text-amber-500" />
        TECHNICAL SPECIFICATION LAYER
      </h3>
    </div>
    
    <div className="text-[9px] text-slate-500 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">
      Transmits 18-band spectral absorbance packets from ESP32-NIR sensor to mobile gateway via encrypted BLE for scooperleash.com.
      <div className="mt-2 text-[8px] font-bold text-amber-600 uppercase tracking-widest">
        Status: Live · CAL_SYNC: OK
      </div>
    </div>

    <div className="space-y-3">
      <div className="flex gap-3">
        <div className="w-8 h-8 rounded bg-amber-50 flex items-center justify-center shrink-0">
          <Terminal size={12} className="text-amber-600" />
        </div>
        <div>
          <h4 className="text-[9px] font-bold text-slate-700 uppercase tracking-wider">Spectral Deconvolution</h4>
          <p className="text-[8px] text-slate-500 leading-tight">32-bit floating point processing of NIR absorbance per wavelength (850nm-1750nm).</p>
        </div>
      </div>

      <div className="flex gap-3">
        <div className="w-8 h-8 rounded bg-green-50 flex items-center justify-center shrink-0">
          <Activity size={12} className="text-green-600" />
        </div>
        <div>
          <h4 className="text-[9px] font-bold text-slate-700 uppercase tracking-wider">Drift Correction</h4>
          <p className="text-[8px] text-slate-500 leading-tight">Thermal monitoring adjusts spectral baseline relative to ambient LED shift (+/- 0.024A).</p>
        </div>
      </div>
    </div>

    <DropdownMenuSeparator className="bg-slate-100" />

    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Network size={10} className="text-slate-400" />
        <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Invisible Chain Architecture</span>
      </div>
      
      <div className="p-2 bg-sky-50 rounded border border-sky-100">
        <Link 
          href="/protocol/ledger" 
          className="flex items-center justify-between group hover:text-sky-600 transition-colors"
        >
          <div className="flex items-center gap-2">
            <Database size={10} className="text-sky-400 group-hover:text-sky-600" />
            <span className="text-[9px] font-bold text-sky-500 group-hover:text-sky-700 uppercase tracking-widest">Access Technical Ledger</span>
          </div>
          <ChevronUp size={10} className="rotate-90 text-sky-300" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-1 text-[8px] text-slate-400 opacity-60">
        <div className="flex justify-between border-b border-slate-50 pb-1">
          <span>SYS.PROVENANCE.01</span>
          <span className="font-bold">ERC-721 Hardware Proof</span>
        </div>
        <div className="flex justify-between">
          <span>SYS.PAYMASTER.03</span>
          <span className="font-bold">Hybrid Orchestration</span>
        </div>
      </div>
    </div>
  </div>
);

const BrandingBlock = ({ className }: { className?: string }) => (
  <div className={cn("flex flex-col items-center", className)}>
    <div className="relative w-16 h-16 aspect-square overflow-hidden rounded-md border border-white/10 shadow-lg">
      <Image src={LOGO_URL} alt="ScooperLeash Logo" fill className="object-cover" />
    </div>
    <div className="flex flex-col items-center relative h-[60px] justify-start">
      <span className="text-[10px] uppercase tracking-[0.2em] text-amber-500 font-bold mt-[12px] z-10">
        Daily Wellness Index
      </span>
      <span className="text-[8px] uppercase tracking-[0.3em] text-[#39FF14] font-mono absolute top-[40px] whitespace-nowrap">
        Design by Maximuseneca
      </span>
    </div>
  </div>
);

export default function Footer() {
  return (
    <footer className="text-center text-muted-foreground text-[9px] py-6 px-6 border-t bg-slate-50/50 mt-auto">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-4">
        <div className="scale-75 origin-bottom">
          <BrandingBlock />
        </div>
        
        <div className="flex items-center justify-center gap-3 md:gap-6 uppercase tracking-widest font-bold mt-2 mb-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 text-amber-600 rounded-full border border-amber-500/20 hover:bg-amber-500 hover:text-white transition-all group outline-none">
                <ShieldCheck size={10} className="text-amber-500 group-hover:text-white" />
                PROTOCOL LAYER
                <ChevronUp size={8} className="opacity-50" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="center" side="top" className="p-0 border-amber-100 bg-[#fffcf0] shadow-2xl rounded-2xl overflow-hidden mb-2">
              <TechnicalSpecContent />
            </DropdownMenuContent>
          </DropdownMenu>
          
          <div className="h-4 w-px bg-slate-200" />
          <Link href="/terms" className="hover:text-primary transition-colors">Legal</Link>
          <Link href="/privacy" className="hover:text-primary transition-colors">Privacy</Link>
        </div>

        <div className="font-bold uppercase tracking-widest text-slate-400 opacity-40">
          Powered by EVURO (c) 2026 · scooperleash.com
        </div>
      </div>
    </footer>
  );
}
