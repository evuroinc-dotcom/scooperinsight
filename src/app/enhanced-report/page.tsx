'use client';

import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft,
  Mail,
  Stethoscope,
  Download,
  FileText,
  ShieldCheck,
  Cpu,
  Zap,
  Plus,
  Eye,
  CheckCircle2
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { ReportStyleSelector, type ReportStyle } from '@/components/report/ReportStyleSelector';
import { DocumentPreview } from '@/components/report/DocumentPreview';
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
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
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
    
    setIsPreviewOpen(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#060b0d] flex items-center justify-center font-mono">
        <div className="text-[#00e5c8] animate-pulse uppercase tracking-[0.4em] text-[10px]">
          Synchronizing Technical Ledger...
        </div>
      </div>
    );
  }

  const hw = getHardwareProfile();
  const hwImage = PlaceHolderImages.find(img => img.id === hw.id);

  return (
    <div className={cn("min-h-screen transition-all duration-500", selectedStyle)}>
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
          Wellness Journal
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
          <h3 className="font-mono text-[10px] uppercase tracking-[0.3em] text-warm-mid">Hardware Registry</h3>
          <div className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-8 items-center bg-white/40 p-6 rounded-2xl border border-black/5">
            <div className="relative aspect-square rounded-xl overflow-hidden border border-black/10 shadow-lg group bg-slate-100">
              {hwImage ? (
                <Image src={hwImage.imageUrl} alt={hw.name} fill className={cn("object-cover grayscale group-hover:grayscale-0 transition-all duration-700", hw.id === 'leash-primary' && "scale-[1.85]")} />
              ) : (
                <div className="w-full h-full bg-slate-200 flex items-center justify-center"><Cpu size={32} className="text-slate-400" /></div>
              )}
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center no-pdf">
                <button onClick={cycleHardware} className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center text-slate-900 shadow-xl"><Plus size={24} /></button>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                 {[
                   { l: 'Hardware Model', v: hw.name },
                   { l: 'Volume Capacity', v: hw.volume },
                   { l: 'Sensor SNR', v: hw.snr },
                   { l: 'NIR Range', v: hw.range },
                 ].map((spec, i) => (
                   <div key={i} className="space-y-1">
                     <span className="text-[9px] uppercase tracking-widest font-bold text-warm-mid">{spec.l}</span>
                     <div className="text-xs font-bold font-mono tracking-tight">{spec.v}</div>
                   </div>
                 ))}
              </div>
              <div className="pt-4 border-t border-black/5 no-pdf">
                 <div className="text-[9px] uppercase tracking-widest font-bold text-warm-mid mb-3">Liner Configuration</div>
                 <div className="flex items-center gap-6">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="plastic" checked={linerType === 'plastic'} onCheckedChange={() => setLinerType('plastic')} />
                      <Label htmlFor="plastic" className="text-[10px] font-bold uppercase tracking-widest text-warm-mid">Plastic</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="paper" checked={linerType === 'paper'} onCheckedChange={() => setLinerType('paper')} />
                      <Label htmlFor="paper" className="text-[10px] font-bold uppercase tracking-widest text-warm-mid">Paper</Label>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <div className="fixed bottom-0 inset-x-0 bg-white/80 backdrop-blur-xl border-t border-black/5 p-6 flex justify-center items-center gap-4 z-[200] no-pdf">
        <Button asChild className="rounded-full bg-blue-600 hover:bg-blue-700 text-white px-8 h-12 font-bold shadow-xl border-none">
          <Link href="/"><ArrowLeft className="mr-2 h-4 w-4" /> Dashboard</Link>
        </Button>
        
        <Button onClick={() => setIsStyleSelectorOpen(true)} className="rounded-full bg-amber-600 hover:bg-amber-700 text-white font-bold px-8 h-12 shadow-xl">
          <FileText className="mr-2 h-5 w-5" /> Format
        </Button>

        <Button onClick={() => setIsPreviewOpen(true)} className="rounded-full bg-amber-600 hover:bg-amber-700 text-white font-bold px-10 h-12 shadow-xl">
          <Eye className="mr-2 h-5 w-5" /> Preview Report
        </Button>
      </div>

      <ReportStyleSelector isOpen={isStyleSelectorOpen} onClose={() => setIsStyleSelectorOpen(false)} onSelect={(s) => { setSelectedStyle(s); setIsStyleSelectorOpen(false); }} />
      
      <DocumentPreview 
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        onFinalize={() => handleExport(false)}
        petData={petData}
        petPhoto={petPhoto}
        hardware={hw}
        insight={insight}
        linerType={linerType}
        userName="Account Registry" // Replace with actual user name if available
      />
    </div>
  );
}

