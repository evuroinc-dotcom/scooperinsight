'use client';

import React, { useState } from 'react';
import { 
  ChevronDown, 
  ArrowLeft,
  Mail,
  MessageSquare,
  Stethoscope,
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
import { cn } from '@/lib/utils';

export default function EnhancedReportPage() {
  const [selectedStyle, setSelectedStyle] = useState<ReportStyle>('journal');
  const [isStyleSelectorOpen, setIsStyleSelectorOpen] = useState(false);
  const { toast } = useToast();

  const handleShare = (method: string) => {
    toast({
      title: `Preparing ${selectedStyle.toUpperCase()} export...`,
      description: `Sending your health journal to ${method.toLowerCase()}.`,
    });
  };

  const handleStyleSelect = (style: ReportStyle) => {
    setSelectedStyle(style);
    setIsStyleSelectorOpen(false);
  };

  return (
    <div id="report-root" className={cn("min-h-screen transition-all duration-500", selectedStyle)}>
      <style jsx global>{`
        :root {
          --paper: #faf7f2;
          --cream: #f3ede3;
          --gold: #c9932a;
          --espresso: #2d1f0e;
        }
        .journal { background: var(--paper); color: #1a1208; }
        .clinical { background: #0b1414; color: #e0f4f4; }
        .snapshot { background: #1a1f2e; color: white; }
      `}</style>

      {/* SUB-HEADER NAVIGATION */}
      <div className="bg-black/10 border-b border-black/5 px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-muted-foreground hover:text-black transition-colors flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
           <ArrowLeft size={14} /> Return to Dashboard
        </Link>
        <div className="font-mono text-[9px] uppercase tracking-widest opacity-40">
           Report ID: TX-4A2F-NIR
        </div>
      </div>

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
                  { l: 'Metabolic', v: '82%' },
                  { l: 'Hydration', v: 'Optimal' },
                  { l: 'Protein', v: 'High' },
                  { l: 'Activity', v: 'Nominal' },
                ].map((v, i) => (
                  <div key={i} className="p-4 rounded-xl border border-black/5 bg-black/5">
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
      </main>

      <div className="fixed bottom-0 inset-x-0 bg-white/80 backdrop-blur-xl border-t border-black/5 p-6 flex justify-center items-center gap-4 z-[200]">
        <Button variant="outline" asChild className="rounded-full border-black/10 hover:bg-black/5 px-8 h-12 text-espresso font-bold">
          <Link href="/"><ArrowLeft className="mr-2 h-4 w-4" /> Dashboard</Link>
        </Button>
        
        <Button onClick={() => setIsStyleSelectorOpen(true)} className="rounded-full bg-amber-600 hover:bg-amber-700 text-white font-bold px-8 h-12 shadow-xl">
          <FileText className="mr-2 h-5 w-5" /> Change Format
        </Button>

        {selectedStyle && (
          <DropdownMenu>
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
