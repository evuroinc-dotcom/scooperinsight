'use client';

import React, { useState } from 'react';
import { 
  ChevronDown, 
  ArrowLeft,
  Mail,
  MessageSquare,
  Stethoscope,
  Printer,
  Download,
  FileText,
  Lock,
  ChevronRight,
  Activity,
  Zap,
  BookOpen
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { ReportStyleSelector, type ReportStyle } from '@/components/report/ReportStyleSelector';
import { cn } from '@/lib/utils';

const LOGO_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9843037033-ce692.firebasestorage.app/o/Screenshot_20251002-162912.png?alt=media&token=e5c5b276-dca3-41df-9cb4-8a28bbd427e2";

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

export default function EnhancedReportPage() {
  const [isStyleSelectorOpen, setIsStyleSelectorOpen] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState<ReportStyle | null>(null);
  const { toast } = useToast();

  const handleShare = (method: string) => {
    toast({
      title: `Preparing ${selectedStyle?.toUpperCase()} export...`,
      description: `Sending your health journal to ${method.toLowerCase()}.`,
    });
  };

  const handleStyleSelect = (style: ReportStyle) => {
    setSelectedStyle(style);
    setIsStyleSelectorOpen(false);
  };

  return (
    <div id="report-root" className={cn("min-h-screen transition-all duration-500", selectedStyle || 'journal')}>
      <style jsx global>{`
        :root {
          --ink: #1a1208;
          --paper: #faf7f2;
          --cream: #f3ede3;
          --gold: #c9932a;
          --gold-light: #f0c96a;
          --amber: #e8a020;
          --espresso: #2d1f0e;
          --sage: #4a7c59;
          --warm-mid: #8c6c3e;
          --hydrated: #2a7de1;
          --balanced: #34a85a;
          --dehydrated: #e07b2a;
          --neon-green: #39FF14;
        }

        .journal { background: var(--paper); color: var(--ink); }
        .clinical { background: #0b1414; color: #e0f4f4; }
        .snapshot { background: #1a1f2e; color: white; }

        .report-header { background: var(--espresso); border-bottom: 3px solid var(--gold); }
        .clinical .report-header { background: #071212; border-bottom: 3px solid #2ada5a; }
        .snapshot .report-header { background: #111522; border-bottom: 2px solid var(--gold); }

        .hydra-track { height: 18px; border-radius: 9px; overflow: hidden; display: flex; margin: 20px 0; position: relative; background: rgba(0,0,0,0.1); }
        .hydra-segment.concentrated { background: #2a7de1; flex: 33; }
        .hydra-segment.balanced { background: #34a85a; flex: 34; }
        .hydra-segment.diluted { background: #e07b2a; flex: 33; }
        .hydra-needle { position: absolute; top: -10px; transform: translateX(-50%); }
        .hydra-needle-dot { width: 16px; height: 16px; border-radius: 50%; border: 3px solid white; background: var(--espresso); box-shadow: 0 2px 8px rgba(0,0,0,0.3); }
      `}</style>

      <header className="report-header px-10 pt-16 pb-12 flex items-center justify-between relative overflow-hidden">
        <div className="absolute top-[-100px] right-[-100px] w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(201,147,42,0.1)_0%,transparent_65%)] pointer-events-none" />
        <Link href="/" className="hover:opacity-80 transition-opacity">
          <BrandingBlock />
        </Link>
        <div className="hidden sm:block text-right opacity-60 font-mono text-[10px] uppercase tracking-widest text-paper">
          Report ID: TX-4A2F-NIR<br />
          Generated: {new Date().toLocaleDateString()}<br />
          Tier: {selectedStyle?.toUpperCase() || 'GUARDIAN'}
        </div>
      </header>

      <main className="max-w-[840px] mx-auto p-10 space-y-8 pb-32">
        <h1 className="text-4xl font-bold font-playfair border-b border-current/10 pb-6">
          {selectedStyle === 'clinical' ? 'Biometric Precision Analysis' : 
           selectedStyle === 'snapshot' ? 'Health Quick-Snapshot' : 
           'Nutritional Wellness Journal'}
        </h1>

        {/* PET PROFILE CARD */}
        <div className="bg-white border-t-4 border-t-gold border-x border-b border-paper shadow-2xl rounded-2xl p-8 grid grid-cols-1 md:grid-cols-[120px_1fr] gap-8 items-start relative overflow-hidden">
          <div className="w-[120px] h-[120px] bg-cream rounded-2xl flex items-center justify-center text-5xl border border-gold/10">
             🐾
          </div>
          <div className="space-y-6">
             <div>
                <h2 className="text-3xl font-bold font-playfair mb-1 text-espresso">Hydra</h2>
                <p className="text-xs uppercase tracking-widest font-bold opacity-60">English Bulldog · Female · 3 yrs</p>
             </div>
             <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { l: 'Metabolic', v: '82%', c: 'bg-black/5' },
                  { l: 'Hydration', v: 'Optimal', c: 'bg-black/5' },
                  { l: 'Protein', v: 'High', c: 'bg-black/5' },
                  { l: 'Activity', v: 'Nominal', c: 'bg-black/5' },
                ].map((v, i) => (
                  <div key={i} className={cn("p-4 rounded-xl border border-black/5", v.c)}>
                    <div className="text-[9px] uppercase tracking-widest text-warm-mid font-bold mb-1">{v.l}</div>
                    <div className="text-sm font-bold text-espresso">{v.v}</div>
                  </div>
                ))}
             </div>
          </div>
        </div>

        {/* NIR SPECTRAL MARKERS SECTION */}
        <div className="p-8 bg-white/40 border border-gold/5 rounded-3xl space-y-8">
           <h3 className="font-mono text-[10px] uppercase tracking-[0.3em] text-warm-mid">NIR Spectral Markers</h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="flex justify-center relative">
                 <svg width="200" height="200" viewBox="0 0 160 160">
                   <circle cx="80" cy="80" r="60" fill="none" stroke="rgba(0,0,0,0.05)" strokeWidth="18"/>
                   <circle cx="80" cy="80" r="60" fill="none" stroke="var(--gold)" strokeWidth="18" strokeDasharray="180 377" transform="rotate(-90 80 80)"/>
                   <circle cx="80" cy="80" r="60" fill="none" stroke="var(--sage)" strokeWidth="18" strokeDasharray="100 377" strokeDashoffset="-180" transform="rotate(-90 80 80)"/>
                 </svg>
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                       <div className="text-2xl font-bold font-playfair">82%</div>
                       <div className="text-[8px] uppercase tracking-widest text-warm-mid">Sync</div>
                    </div>
                 </div>
              </div>
              <div className="space-y-6">
                {[
                  { l: 'Protein Absorption', v: '34%' },
                  { l: 'Lipid Density', v: '22%' },
                  { l: 'Complex Carb', v: '20%' },
                ].map((row, i) => (
                  <div key={i} className="flex justify-between items-center border-b border-black/5 pb-3">
                    <span className="text-sm text-warm-mid">{row.l}</span>
                    <span className="text-lg font-bold text-espresso">{row.v}</span>
                  </div>
                ))}
              </div>
           </div>
        </div>

        {/* HYDRATION INDEX BAR */}
        <div className="p-8 bg-white/40 border border-gold/5 rounded-3xl space-y-6">
          <div className="flex justify-between items-center">
             <span className="text-[10px] uppercase tracking-[0.3em] text-blue-500 font-bold">Concentrated</span>
             <span className="text-[10px] uppercase tracking-[0.3em] text-green-500 font-bold">Balanced</span>
             <span className="text-[10px] uppercase tracking-[0.3em] text-orange-500 font-bold">Diluted</span>
          </div>
          <div className="hydra-track">
            <div className="hydra-segment concentrated"></div>
            <div className="hydra-segment balanced"></div>
            <div className="hydra-segment diluted"></div>
            <div className="hydra-needle" style={{ left: '42%' }}>
              <div className="hydra-needle-dot"></div>
            </div>
          </div>
          <p className="text-sm text-warm-mid leading-relaxed italic">
            NIR Scanning indicates <strong>Optimal Baseline</strong>. Amino acid markers are consistent with breed-standard protein synthesis targets.
          </p>
        </div>

        {/* NEW ANALYTICAL MODULES: HEALTHY PET VS BALANCED DIET */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           {/* Column 1: Healthy Pet (Blue) */}
           <div className="space-y-6">
              <h3 className="text-2xl font-bold font-playfair text-blue-700">Healthy Pet</h3>
              <ul className="space-y-3">
                 {[
                   'Sustained hydration levels (84%)',
                   'Consistent protein synthesis',
                   'Active metabolic baseline',
                   'Optimal lipid distribution',
                   'High-fidelity biometrics'
                 ].map((item, i) => (
                   <li key={i} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-2 shrink-0" />
                      <span className="text-sm text-warm-mid leading-tight">{item}</span>
                   </li>
                 ))}
              </ul>
           </div>

           {/* Column 2: Balanced Diet (Red) */}
           <div className="space-y-6">
              <h3 className="text-2xl font-bold font-playfair text-red-700">Balanced Diet</h3>
              <ul className="space-y-3">
                 {[
                   'Maintained complex carb ratio',
                   'Regulated caloric ingestion',
                   'High fiber intake recommended',
                   'Low sodium markers detected',
                   'Breed-specific nutrient sync'
                 ].map((item, i) => (
                   <li key={i} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-2 shrink-0" />
                      <span className="text-sm text-warm-mid leading-tight">{item}</span>
                   </li>
                 ))}
              </ul>
           </div>
        </div>

        {/* CLINICAL DATA GATE (ONLY FOR ELITE) */}
        {selectedStyle === 'clinical' && (
           <div className="mt-12 p-8 border border-cyan-500/20 bg-cyan-500/5 rounded-3xl font-mono text-[10px] space-y-6 animate-in fade-in slide-in-from-bottom-4">
              <h4 className="text-cyan-500 font-bold uppercase tracking-[0.3em]">Spectral Raw Data — NIR_ScanPacket_v4</h4>
              <div className="grid grid-cols-9 gap-2">
                {[40, 20, 35, 80, 45, 30, 90, 60, 25, 40, 55, 30, 20, 15, 10, 5, 25, 10, 40, 20, 35, 80, 45, 30, 90, 60, 25].map((v, i) => (
                  <div key={i} className="bg-cyan-500/20 h-10 flex items-end">
                    <div className="bg-cyan-500 w-full" style={{ height: `${v}%` }} />
                  </div>
                ))}
              </div>
              <p className="text-cyan-500/60 uppercase tracking-widest">DRIFT_CORRECT: 22.4°C | CRC_16: OK | UPTIME: 4291ms | SERIAL: SL-STD-NIR-01</p>
           </div>
        )}
      </main>

      {/* BOTTOM ACTION TRAY */}
      <div className="fixed bottom-0 inset-x-0 bg-white/80 backdrop-blur-xl border-t border-black/5 p-6 flex justify-center items-center gap-4 z-[200]">
        <Button variant="outline" asChild className="rounded-full border-black/10 hover:bg-black/5 px-8 h-12 text-espresso font-bold">
          <Link href="/"><ArrowLeft className="mr-2 h-4 w-4" /> Dashboard</Link>
        </Button>
        
        {!selectedStyle ? (
          <Button onClick={() => setIsStyleSelectorOpen(true)} className="rounded-full bg-amber-600 hover:bg-amber-700 text-white font-bold px-8 h-12 shadow-xl">
            <FileText className="mr-2 h-5 w-5" /> Choose Format
          </Button>
        ) : (
          <DropdownMenu defaultOpen={false}>
            <DropdownMenuTrigger asChild>
              <Button className="rounded-full bg-amber-600 hover:bg-amber-700 text-white font-bold px-10 h-12 shadow-xl shadow-amber-600/20">
                <Download className="mr-2 h-5 w-5" /> Export {selectedStyle.charAt(0).toUpperCase() + selectedStyle.slice(1)}
                <ChevronDown className="ml-3 opacity-50 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="center" className="w-[280px] bg-white border-amber-100 p-2 shadow-2xl rounded-2xl mb-2">
              <DropdownMenuItem onClick={() => handleShare('Email')} className="rounded-xl py-3 cursor-pointer hover:bg-amber-50">
                <Mail className="mr-3 h-4 w-4 text-amber-600" /> Share via Email
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleShare('SMS')} className="rounded-xl py-3 cursor-pointer hover:bg-amber-50">
                <MessageSquare className="mr-3 h-4 w-4 text-amber-600" /> Share via SMS
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleShare('Vet')} className="rounded-xl py-3 cursor-pointer hover:bg-amber-50">
                <Stethoscope className="mr-3 h-4 w-4 text-amber-600" /> Send to Veterinarian
              </DropdownMenuItem>
              <DropdownMenuSeparator className="my-2" />
              <DropdownMenuItem onClick={() => setIsStyleSelectorOpen(true)} className="rounded-xl py-2 cursor-pointer text-xs text-warm-mid italic justify-center">
                Change Analytics Tier
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>

      <ReportStyleSelector 
        isOpen={isStyleSelectorOpen}
        onClose={() => setIsStyleSelectorOpen(false)}
        onSelect={handleStyleSelect}
      />
    </div>
  );
}
