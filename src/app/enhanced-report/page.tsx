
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
  FileText
} from 'lucide-react';
import Link from 'next/link';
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

export default function EnhancedReportPage() {
  const [isStyleSelectorOpen, setIsStyleSelectorOpen] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState<ReportStyle | null>(null);
  const { toast } = useToast();

  const handleShare = (method: string) => {
    toast({
      title: `Preparing ${selectedStyle?.toUpperCase()} export...`,
      description: `Sending your health journal to ${method.toLowerCase()}.`,
    });
    setSelectedStyle(null);
  };

  const handleStyleSelect = (style: ReportStyle) => {
    setSelectedStyle(style);
    setIsStyleSelectorOpen(false);
  };

  return (
    <div className={`report-page-container ${selectedStyle || 'journal'} w-full`}>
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
          --pie-protein: #c9932a;
          --pie-fiber: #4a7c59;
          --pie-fat: #e07b2a;
          --pie-moisture: #2a7de1;
          --pie-carb: #d4a953;
          --neon-green: #39FF14;
        }

        .report-page-container {
          min-height: 100vh;
          font-family: 'DM Sans', sans-serif;
          transition: all 0.5s ease;
        }

        /* THEME: JOURNAL */
        .report-page-container.journal { background: var(--cream); color: var(--ink); }
        .journal .report-header { background: var(--espresso); border-bottom: 3px solid var(--gold); }
        
        /* THEME: CLINICAL */
        .report-page-container.clinical { background: #0b1414; color: #e0f4f4; }
        .clinical .report-header { background: #071212; border-bottom: 3px solid #2ada5a; }
        .clinical .profile-card { background: #111f1f; border-color: #1e4040; color: #e0f4f4; }
        .clinical .report-main-title { color: #2adada; }

        /* THEME: SNAPSHOT */
        .report-page-container.snapshot { background: #1a1f2e; color: white; }
        .snapshot .report-header { background: #111522; border-bottom: 2px solid var(--gold); }
        .snapshot .profile-card { background: #111522; border-color: #1e2540; }

        .report-header {
          padding: 18px 28px 14px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .brand { display: flex; flex-direction: column; align-items: center; text-decoration: none; }
        .brand-name {
          font-family: 'Playfair Display', serif;
          color: var(--paper);
          font-size: 17px;
          letter-spacing: 0.02em;
        }
        
        .brand-wellness-index {
          font-size: 9px; font-weight: 700; color: #fbbf24; text-transform: uppercase; letter-spacing: 0.15em; 
          margin-top: 12px; z-index: 10;
        }
        .brand-attribution {
          font-family: 'DM Mono', monospace;
          font-size: 7px;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          color: var(--neon-green);
          position: absolute; top: 40px; white-space: nowrap;
        }

        .report-body { max-width: 780px; margin: 0 auto; padding: 28px 20px 100px; }
        .report-main-title { font-family: 'Playfair Display', serif; font-size: 32px; font-weight: 700; margin-bottom: 22px; line-height: 1.2; border-bottom: 1px solid rgba(201,147,42,0.2); padding-bottom: 14px; }

        .profile-card {
          border-radius: 14px; padding: 22px;
          display: grid; grid-template-columns: 100px 1fr; gap: 20px;
          align-items: start; margin-bottom: 22px; box-shadow: 0 4px 20px rgba(0,0,0,0.1);
          position: relative; overflow: hidden;
          background: white; border: 1px solid #e8dcc8;
        }
        .profile-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 4px; background: var(--gold); }

        .pet-avatar { width: 100px; height: 100px; border-radius: 12px; background: rgba(0,0,0,0.05); display: flex; align-items: center; justify-content: center; position: relative; }
        .pet-vitals { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 12px; }
        .vital-chip { background: rgba(0,0,0,0.03); border-radius: 8px; padding: 8px; border: 1px solid rgba(0,0,0,0.05); }
        .vital-label { font-size: 8px; text-transform: uppercase; letter-spacing: 0.1em; color: var(--warm-mid); }
        .vital-value { font-size: 13px; font-weight: 700; }

        .nutrition-card { background: rgba(255,255,255,0.02); border-radius: 14px; padding: 24px; border: 1px solid rgba(201,147,42,0.1); }
        
        .hydra-track { height: 18px; border-radius: 9px; overflow: hidden; display: flex; margin: 20px 0; position: relative; background: rgba(0,0,0,0.1); }
        .hydra-segment.hydrated { background: #2a7de1; flex: 33; }
        .hydra-segment.balanced { background: #34a85a; flex: 34; }
        .hydra-segment.dehy { background: #e07b2a; flex: 33; }
        .hydra-needle { position: absolute; top: -10px; transform: translateX(-50%); }
        .hydra-needle-dot { width: 16px; height: 16px; border-radius: 50%; border: 3px solid white; background: var(--espresso); box-shadow: 0 2px 8px rgba(0,0,0,0.3); }

        .actions-tray { position: fixed; bottom: 30px; right: 30px; display: flex; gap: 12px; z-index: 100; }

        @media (max-width: 640px) {
          .pet-vitals { grid-template-columns: 1fr 1fr; }
          .profile-card { grid-template-columns: 1fr; }
        }
      `}</style>

      <header className="report-header">
        <Link href="/" className="brand">
          <div className="brand-name">Scooper<span>Insight</span></div>
          <div className="flex flex-col items-center relative h-[60px] justify-start">
            <span className="brand-wellness-index">Daily Wellness Index</span>
            <span className="brand-attribution">Design by Maximuseneca</span>
          </div>
        </Link>
        <div className="hidden sm:block text-right opacity-60 font-mono text-[10px] uppercase tracking-widest">
          Report ID: TX-4A2F-NIR<br />
          Generated: {new Date().toLocaleDateString()}
        </div>
      </header>

      <main className="report-body">
        <h1 className="report-main-title">
          {selectedStyle === 'clinical' ? 'Biometric Precision Analysis' : 
           selectedStyle === 'snapshot' ? 'Health Quick-Snapshot' : 
           'Nutritional Wellness Journal'}
        </h1>

        <div className="profile-card">
          <div className="pet-avatar">
            <svg viewBox="0 0 80 80" fill="none" className="w-20 h-20">
              <ellipse cx="40" cy="52" rx="22" ry="16" fill="#c9841a"/>
              <circle cx="40" cy="28" r="16" fill="#d4922a"/>
              <circle cx="33" cy="25" r="4" fill="#2d1f0e"/>
              <circle cx="47" cy="25" r="4" fill="#2d1f0e"/>
              <path d="M58 45 Q72 36 68 28" stroke="#c9841a" strokeWidth="5" strokeLinecap="round" fill="none"/>
            </svg>
          </div>
          <div>
            <h2 className="text-2xl font-bold font-playfair mb-1">Hydra</h2>
            <p className="text-xs uppercase tracking-widest font-bold opacity-60">English Bulldog · Female · 3 yrs</p>
            <div className="pet-vitals">
              <div className="vital-chip">
                <div className="vital-label">Metabolic</div>
                <div className="vital-value">82%</div>
              </div>
              <div className="vital-chip">
                <div className="vital-label">Hydration</div>
                <div className="vital-value">Optimal</div>
              </div>
              <div className="vital-chip">
                <div className="vital-label">Protein</div>
                <div className="vital-value">High</div>
              </div>
              <div className="vital-chip">
                <div className="vital-label">Activity</div>
                <div className="vital-value">Nominal</div>
              </div>
            </div>
          </div>
        </div>

        {selectedStyle !== 'snapshot' && (
          <div className="nutrition-card mb-8">
            <h3 className="font-mono text-[10px] uppercase tracking-widest mb-6 opacity-60">NIR Spectral Markers</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="flex justify-center">
                <svg width="160" height="160" viewBox="0 0 160 160">
                  <circle cx="80" cy="80" r="60" fill="none" stroke="currentColor" strokeWidth="15" className="opacity-10"/>
                  <circle cx="80" cy="80" r="60" fill="none" stroke="var(--gold)" strokeWidth="15" strokeDasharray="180 377" transform="rotate(-90 80 80)"/>
                  <circle cx="80" cy="80" r="60" fill="none" stroke="var(--sage)" strokeWidth="15" strokeDasharray="100 377" strokeDashoffset="-180" transform="rotate(-90 80 80)"/>
                </svg>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-current/10 pb-2">
                  <span className="text-sm">Protein Absorption</span>
                  <span className="font-bold">34%</span>
                </div>
                <div className="flex justify-between items-center border-b border-current/10 pb-2">
                  <span className="text-sm">Lipid Density</span>
                  <span className="font-bold">22%</span>
                </div>
                <div className="flex justify-between items-center border-b border-current/10 pb-2">
                  <span className="text-sm">Complex Carb</span>
                  <span className="font-bold">20%</span>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="p-6 bg-black/5 rounded-2xl border border-current/5">
          <div className="flex justify-between mb-4">
            <span className="text-[9px] uppercase tracking-widest text-blue-500 font-bold">Concentrated</span>
            <span className="text-[9px] uppercase tracking-widest text-green-500 font-bold">Balanced</span>
            <span className="text-[9px] uppercase tracking-widest text-orange-500 font-bold">Diluted</span>
          </div>
          <div className="hydra-track">
            <div className="hydra-segment hydrated"></div>
            <div className="hydra-segment balanced"></div>
            <div className="hydra-segment dehy"></div>
            <div className="hydra-needle" style={{ left: '42%' }}>
              <div className="hydra-needle-dot"></div>
            </div>
          </div>
          <p className="text-sm opacity-80 leading-relaxed mt-4">
            NIR Scanning indicates <strong>Optimal Baseline</strong>. Amino acid markers are consistent with breed-standard protein synthesis targets.
          </p>
        </div>

        {selectedStyle === 'clinical' && (
           <div className="mt-12 p-6 border border-cyan-500/20 bg-cyan-500/5 rounded-xl font-mono text-[10px]">
              <h4 className="text-cyan-500 font-bold mb-4 uppercase tracking-widest">Spectral Raw Data — NIR_ScanPacket_v4</h4>
              <div className="grid grid-cols-6 gap-2">
                {[40, 20, 35, 80, 45, 30, 90, 60, 25, 40, 55, 30, 20, 15, 10, 5, 25, 10].map((v, i) => (
                  <div key={i} className="bg-cyan-500/20 h-8 flex items-end">
                    <div className="bg-cyan-500 w-full" style={{ height: `${v}%` }} />
                  </div>
                ))}
              </div>
              <p className="mt-4 text-cyan-500/60 uppercase">DRIFT_CORRECT: 22.4°C | CRC_16: OK | UPTIME: 4291ms</p>
           </div>
        )}
      </main>

      <div className="actions-tray">
        <Button variant="outline" asChild className="rounded-full bg-white/80 backdrop-blur-sm shadow-xl">
          <Link href="/"><ArrowLeft className="mr-2" size={16} /> Dashboard</Link>
        </Button>
        
        {!selectedStyle ? (
          <Button onClick={() => setIsStyleSelectorOpen(true)} className="rounded-full bg-amber-600 hover:bg-amber-700 text-white font-bold px-8 shadow-xl">
            <FileText className="mr-2" size={18} /> Choose Format
          </Button>
        ) : (
          <DropdownMenu defaultOpen={true}>
            <DropdownMenuTrigger asChild>
              <Button className="rounded-full bg-amber-600 hover:bg-amber-700 text-white font-bold px-8 shadow-xl">
                <Download className="mr-2" size={18} /> Share {selectedStyle}
                <ChevronDown className="ml-2 opacity-50" size={16} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[240px] bg-white border-amber-100">
              <DropdownMenuItem onClick={() => handleShare('Email')} className="cursor-pointer">
                <Mail className="mr-3 h-4 w-4 text-amber-600" /> Share via Email
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleShare('SMS')} className="cursor-pointer">
                <MessageSquare className="mr-3 h-4 w-4 text-amber-600" /> Share via SMS
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleShare('Vet')} className="cursor-pointer">
                <Stethoscope className="mr-3 h-4 w-4 text-amber-600" /> Send to Veterinarian
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-amber-50" />
              <DropdownMenuItem onClick={() => setSelectedStyle(null)} className="h-10 cursor-pointer italic text-xs justify-center opacity-50">
                Change Format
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
