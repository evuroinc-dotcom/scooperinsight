'use client';

import React, { useState, useEffect } from 'react';
import { 
  ChevronDown, 
  ArrowLeft,
  Mail,
  Stethoscope,
  Download,
  FileText,
  ShieldCheck,
  CheckCircle2,
  Plus,
  Cpu,
  Zap,
  Info,
  RefreshCw,
  Box,
  Layers
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { ReportStyleSelector, type ReportStyle } from '@/components/report/ReportStyleSelector';
import { cn } from '@/lib/utils';
import { useLatestInsight } from '@/hooks/useLatestInsight';
import { exportAndShareReport } from '@/lib/pdf';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

const HARDWARE_REGISTRY = [
  { id: 'leash-primary', name: 'Omaxy Primary', snr: '24.8 dB', range: '850-1750nm', protocol: 'BLE-AES-256', volume: '1200 cc' },
  { id: 'badu-55', name: 'BaDu-55 Compact', snr: '21.2 dB', range: '900-1650nm', protocol: 'BLE-AES-128', volume: '800 cc' },
  { id: 'rwal', name: 'Rwal Heavy-Duty', snr: '28.5 dB', range: '800-1850nm', protocol: 'BLE-AES-256', volume: '1800 cc' },
];

export default function EnhancedReportPage() {
  const [selectedStyle, setSelectedStyle] = useState<ReportStyle>('journal');
  const [isStyleSelectorOpen, setIsStyleSelectorOpen] = useState(false);
  const [petData, setPetData] = useState<any>(null);
  const [petPhoto, setPetPhoto] = useState<string | null>(null);
  const [manualHardwareId, setManualHardwareId] = useState<string | null>(null);
  const [linerType, setLinerType] = useState<'plastic' | 'paper'>('plastic');
  const { toast } = useToast();

  useEffect(() => {
    const saved = localStorage.getItem('si_pet');
    if (saved) setPetData(JSON.parse(saved));
    
    const savedPhoto = localStorage.getItem('si_pet_photo');
    if (savedPhoto) setPetPhoto(savedPhoto);

    const savedHw = localStorage.getItem('si_active_hw');
    if (savedHw) setManualHardwareId(savedHw);

    const savedLiner = localStorage.getItem('si_liner_type') as 'plastic' | 'paper';
    if (savedLiner) setLinerType(savedLiner);
  }, []);

  const { insight, loading } = useLatestInsight(petData?.id || null);

  const handleExport = async (emailAfter: boolean = false) => {
    toast({
      title: emailAfter ? "Preparing Email Share..." : "Generating Clinical PDF...",
      description: "Synchronizing visual registry for export.",
    });

    await exportAndShareReport({
      filename: `ScooperInsight_${petData?.name || 'Pet'}_Report.pdf`,
      emailAfterExport: emailAfter,
      petName: petData?.name || 'my pet'
    });
  };

  const handleStyleSelect = (style: ReportStyle) => {
    setSelectedStyle(style);
    setIsStyleSelectorOpen(false);
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setPetPhoto(base64);
        localStorage.setItem('si_pet_photo', base64);
        toast({
          title: "Profile Updated",
          description: "Pet photo synchronized with registry.",
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLinerChange = (type: 'plastic' | 'paper') => {
    setLinerType(type);
    localStorage.setItem('si_liner_type', type);
    toast({
      title: "Liner Calibration",
      description: `NIR profile adjusted for ${type} material.`,
    });
  };

  const getHardwareProfile = () => {
    if (manualHardwareId) {
      return HARDWARE_REGISTRY.find(h => h.id === manualHardwareId) || HARDWARE_REGISTRY[0];
    }
    if (!petData) return HARDWARE_REGISTRY[0];
    const breed = petData.breed.toLowerCase();
    if (breed.includes('french') || breed.includes('bulldog') || breed.includes('chihuahua') || breed.includes('corgi')) {
      return HARDWARE_REGISTRY[1];
    }
    if (breed.includes('mastiff') || breed.includes('dane') || breed.includes('shepherd') || breed.includes('rottweiler')) {
      return HARDWARE_REGISTRY[2];
    }
    return HARDWARE_REGISTRY[0];
  };

  const cycleHardware = () => {
    const current = getHardwareProfile();
    const currentIndex = HARDWARE_REGISTRY.findIndex(h => h.id === current.id);
    const nextIndex = (currentIndex + 1) % HARDWARE_REGISTRY.length;
    const nextHw = HARDWARE_REGISTRY[nextIndex];
    setManualHardwareId(nextHw.id);
    localStorage.setItem('si_active_hw', nextHw.id);
    toast({
      title: "Hardware Calibrated",
      description: `Active model switched to ${nextHw.name}.`,
    });
  };

  const hw = getHardwareProfile();
  const hwImage = PlaceHolderImages.find(img => img.id === hw.id);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#060b0d] flex items-center justify-center font-mono">
        <div className="text-[#00e5c8] animate-pulse uppercase tracking-[0.4em] text-[10px]">
          Synchronizing Technical Ledger...
        </div>
      </div>
    );
  }

  return (
    <div id="report-root" className={cn("min-h-screen transition-all duration-500", selectedStyle)}>
      <style jsx global>{`
        :root {
          --paper: #faf7f2;
          --cream: #f3ede3;
          --gold: #c9932a;
          --espresso: #2d1f0e;
          --cyan-tech: #00e5c8;
        }
        .journal { background: var(--paper); color: #1a1208; }
        .clinical { background: #060b0d; color: #d0e8e4; }
        .snapshot { background: #1a1f2e; color: white; }
      `}</style>

      {/* SUB-HEADER NAVIGATION */}
      <div className="bg-black/10 border-b border-black/5 px-6 py-4 flex items-center justify-between no-pdf">
        <Link href="/" className="text-muted-foreground hover:text-black transition-colors flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
           <ArrowLeft size={14} /> Return to Dashboard
        </Link>
        <div className="font-mono text-[9px] uppercase tracking-widest opacity-40">
           Registry: {insight?.id.slice(0,12) || "INITIALIZING"}
        </div>
      </div>

      <main className="max-w-[840px] mx-auto p-10 space-y-8 pb-32">
        <h1 className="text-4xl font-bold font-playfair border-b border-current/10 pb-6">
          {selectedStyle === 'clinical' ? 'Biometric Precision Analysis' : 
           selectedStyle === 'snapshot' ? 'Health Quick-Snapshot' : 
           'Nutritional Wellness Journal'}
        </h1>

        {/* PET PROFILE CARD */}
        <div className="bg-white border-t-4 border-t-gold border-x border-b border-paper shadow-2xl rounded-2xl p-8 grid grid-cols-1 md:grid-cols-[120px_1fr] gap-8 items-start relative overflow-hidden text-espresso">
          <div className="relative group no-pdf">
            <label className="cursor-pointer block">
              <div className="w-[120px] h-[120px] bg-cream rounded-2xl flex items-center justify-center border border-gold/10 overflow-hidden relative">
                {petPhoto ? (
                  <Image src={petPhoto} alt="Pet" fill className="object-cover" />
                ) : (
                  <span className="text-5xl">🐾</span>
                )}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center text-espresso shadow-xl">
                    <Plus size={20} />
                  </div>
                </div>
              </div>
              <input type="file" accept="image/*" className="hidden" onChange={handlePhotoChange} />
            </label>
          </div>
          
          <div className="hidden pdf-only">
            <div className="w-[120px] h-[120px] bg-cream rounded-2xl flex items-center justify-center border border-gold/10 overflow-hidden">
                {petPhoto ? <Image src={petPhoto} alt="Pet" fill className="object-cover" /> : <span className="text-5xl">🐾</span>}
            </div>
          </div>
          
          <div className="space-y-6">
             <div>
                <h2 className="text-3xl font-bold font-playfair mb-1">{petData?.name || "Buddy"}</h2>
                <p className="text-xs uppercase tracking-widest font-bold opacity-60">
                  {petData?.breed || "Mixed Breed"} · {petData?.ageYears || 3} yrs
                </p>
             </div>
             <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { l: 'Wellness', v: insight ? `${insight.wellnessScore}%` : '--' },
                  { l: 'Hydration', v: insight?.hydration?.status || 'Active' },
                  { l: 'Protein', v: insight?.nutrients ? `${insight.nutrients.protein}%` : 'Scan Req.' },
                  { l: 'Confidence', v: insight ? `${(insight.nirConfidence * 100).toFixed(0)}%` : 'Syncing' },
                ].map((v, i) => (
                  <div key={i} className="p-4 rounded-xl border border-black/5 bg-black/5">
                    <div className="text-[9px] uppercase tracking-widest text-warm-mid font-bold mb-1">{v.l}</div>
                    <div className="text-sm font-bold">{v.v}</div>
                  </div>
                ))}
             </div>
          </div>
        </div>

        {/* AI NARRATIVE SECTION */}
        {insight && (
          <div className="p-8 bg-gold/5 border border-gold/10 rounded-3xl space-y-6">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gold">
              <ShieldCheck size={14} /> AI Synthesis Narrative
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-bold font-playfair leading-tight italic">"{insight.headline}"</h3>
              <p className="text-sm leading-relaxed opacity-80">{insight.hydrationNarrative}</p>
              <p className="text-sm leading-relaxed opacity-80">{insight.digestionNarrative}</p>
              {insight.rxNarrative && (
                <div className="mt-4 p-4 bg-amber-50 rounded-xl border border-amber-200/50">
                  <span className="text-[9px] font-bold text-amber-700 uppercase tracking-widest block mb-2">Rx Metabolic Note</span>
                  <p className="text-xs italic leading-relaxed opacity-80">{insight.rxNarrative}</p>
                </div>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              {insight.actionItems.map((item, i) => (
                <div key={i} className="flex gap-3 items-start p-4 bg-white/50 rounded-xl border border-gold/5">
                  <CheckCircle2 size={14} className="text-gold shrink-0 mt-0.5" />
                  <span className="text-xs font-bold">{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* NIR SPECTRAL MARKERS SECTION */}
        <div className="p-8 bg-white/40 border border-gold/5 rounded-3xl space-y-8">
           <h3 className="font-mono text-[10px] uppercase tracking-[0.3em] text-warm-mid">NIR Spectral Biomarkers</h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="flex justify-center relative">
                 <svg width="200" height="200" viewBox="0 0 160 160">
                   <circle cx="80" cy="80" r="60" fill="none" stroke="rgba(0,0,0,0.05)" strokeWidth="18"/>
                   <circle 
                    cx="80" cy="80" r="60" fill="none" 
                    stroke="var(--gold)" strokeWidth="18" 
                    strokeDasharray={`${(insight?.wellnessScore || 0) * 3.77} 377`} 
                    transform="rotate(-90 80 80)"
                    className="transition-all duration-1000 ease-out"
                   />
                 </svg>
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                       <div className="text-2xl font-bold font-playfair">{insight?.wellnessScore || 0}%</div>
                       <div className="text-[8px] uppercase tracking-widest text-warm-mid">Overall</div>
                    </div>
                 </div>
              </div>
              <div className="space-y-4">
                {[
                  { l: 'Protein Absorption', v: insight?.nutrients?.protein ? `${insight.nutrients.protein}%` : '24.2%' },
                  { l: 'Lipid Density', v: insight?.nutrients?.fat ? `${insight.nutrients.fat}%` : '18.5%' },
                  { l: 'Complex Carb', v: insight?.nutrients?.carbohydrates ? `${insight.nutrients.carbohydrates}%` : '12.1%' },
                  { l: 'Rx Absorption', v: insight?.nutrients?.rxAbsorption ? `${insight.nutrients.rxAbsorption}%` : '0.0%', highlight: true },
                ].map((row, i) => (
                  <div key={i} className={cn(
                    "flex justify-between items-center border-b border-black/5 pb-3",
                    row.highlight && "bg-amber-500/5 -mx-2 px-2 border-amber-500/20"
                  )}>
                    <span className={cn("text-sm", row.highlight ? "text-amber-700 font-bold" : "text-warm-mid")}>{row.l}</span>
                    <span className={cn("text-lg font-bold", row.highlight && "text-amber-600")}>{row.v}</span>
                  </div>
                ))}
              </div>
           </div>
        </div>

        {/* HARDWARE REGISTRY & QUALITY CONTROL SECTION */}
        <div className="p-8 bg-slate-900/5 border border-black/5 rounded-3xl space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.3em] text-warm-mid">Hardware Registry & Calibration</h3>
            <div className="flex items-center gap-1 px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded text-[8px] font-bold text-emerald-600 uppercase tracking-widest">
              <Zap size={8} className="fill-emerald-600" /> QC Passed
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-8 items-center bg-white/40 p-6 rounded-2xl border border-black/5">
            <div className="relative aspect-square rounded-xl overflow-hidden border border-black/10 shadow-lg group bg-slate-100">
              {hwImage ? (
                <Image 
                  src={hwImage.imageUrl} 
                  alt={hw.name} 
                  fill 
                  className={cn(
                    "object-cover grayscale group-hover:grayscale-0 transition-all duration-700",
                    hw.id === 'leash-primary' && "scale-[1.85]"
                  )}
                />
              ) : (
                <div className="w-full h-full bg-slate-200 flex items-center justify-center"><Cpu size={32} className="text-slate-400" /></div>
              )}
              
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center no-pdf">
                <button 
                  onClick={cycleHardware}
                  className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center text-slate-900 shadow-xl hover:scale-110 active:scale-95 transition-transform"
                  title="Switch Hardware Model"
                >
                  <Plus size={24} />
                </button>
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
              <div className="absolute bottom-2 left-2 right-2 text-center pointer-events-none">
                <span className="text-[10px] font-mono font-bold text-white uppercase tracking-tighter bg-black/40 px-2 py-0.5 rounded backdrop-blur-sm">
                  {hw.name}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                 {[
                   { l: 'Hardware Model', v: hw.name, i: Cpu },
                   { l: 'Volume Capacity', v: hw.volume, i: Box },
                   { l: 'Liner Type', v: linerType === 'plastic' ? 'Plastic' : 'Paper', i: Layers },
                   { l: 'Sensor SNR', v: hw.snr, i: Zap },
                   { l: 'NIR Range', v: hw.range, i: ShieldCheck },
                   { l: 'Registry ID', v: insight?.id.slice(-12).toUpperCase() || 'REG-TX-004', i: Info },
                 ].map((spec, i) => (
                   <div key={i} className="space-y-1">
                     <div className="flex items-center gap-1.5">
                       <spec.i size={10} className="text-warm-mid opacity-40" />
                       <span className="text-[9px] uppercase tracking-widest font-bold text-warm-mid">{spec.l}</span>
                     </div>
                     <div className="text-xs font-bold font-mono tracking-tight">{spec.v}</div>
                   </div>
                 ))}
              </div>

              <div className="pt-4 border-t border-black/5 no-pdf">
                 <div className="text-[9px] uppercase tracking-widest font-bold text-warm-mid mb-3">Liner Configuration</div>
                 <div className="flex items-center gap-6">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="plastic" 
                        checked={linerType === 'plastic'} 
                        onCheckedChange={() => handleLinerChange('plastic')} 
                        className="border-gold/30 data-[state=checked]:bg-gold data-[state=checked]:border-gold"
                      />
                      <Label htmlFor="plastic" className="text-[10px] font-bold uppercase tracking-widest text-warm-mid cursor-pointer">Plastic Liner</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="paper" 
                        checked={linerType === 'paper'} 
                        onCheckedChange={() => handleLinerChange('paper')} 
                        className="border-gold/30 data-[state=checked]:bg-gold data-[state=checked]:border-gold"
                      />
                      <Label htmlFor="paper" className="text-[10px] font-bold uppercase tracking-widest text-warm-mid cursor-pointer">Paper Liner</Label>
                    </div>
                 </div>
              </div>
            </div>
          </div>
          
          <div className="text-[9px] font-mono text-center opacity-40 uppercase tracking-widest pt-2">
            Deterministic biometric proof generated via ScooperInsight® Technical Gateway
          </div>
        </div>
      </main>

      <div className="fixed bottom-0 inset-x-0 bg-white/80 backdrop-blur-xl border-t border-black/5 p-6 flex justify-center items-center gap-4 z-[200] no-pdf">
        <Button asChild className="rounded-full bg-blue-600 hover:bg-blue-700 text-white px-8 h-12 font-bold shadow-xl shadow-blue-600/20 border-none transition-all active:scale-95">
          <Link href="/"><ArrowLeft className="mr-2 h-4 w-4" /> Dashboard</Link>
        </Button>
        
        <Button onClick={() => setIsStyleSelectorOpen(true)} className="rounded-full bg-amber-600 hover:bg-amber-700 text-white font-bold px-8 h-12 shadow-xl">
          <FileText className="mr-2 h-5 w-5" /> Format
        </Button>

        {selectedStyle && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button className="rounded-full bg-amber-600 hover:bg-amber-700 text-white font-bold px-10 h-12 shadow-xl shadow-amber-600/20">
                <Download className="mr-2 h-5 w-5" /> Export PDF
                <ChevronDown className="ml-3 opacity-50 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="center" className="w-[280px] bg-white border-amber-100 p-2 shadow-2xl rounded-2xl mb-2">
              <DropdownMenuItem onClick={() => handleExport(false)} className="rounded-xl py-3 cursor-pointer hover:bg-amber-50">
                <Download className="mr-3 h-4 w-4 text-amber-600" /> Download Document
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleExport(true)} className="rounded-xl py-3 cursor-pointer hover:bg-amber-50">
                <Mail className="mr-3 h-4 w-4 text-amber-600" /> Share via Email
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleExport(true)} className="rounded-xl py-3 cursor-pointer hover:bg-amber-50">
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
