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
      title: method === 'Printer' ? 'Connecting to printer...' : `Preparing share via ${method}...`,
      description: `Your ${selectedStyle?.toUpperCase()} style report is being formatted for export.`,
    });
    setSelectedStyle(null);
  };

  const handleStyleSelect = (style: ReportStyle) => {
    setSelectedStyle(style);
    setIsStyleSelectorOpen(false);
  };

  return (
    <div className="report-page-container">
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
          --pie-ash: #9b8fa0;
          --pie-carb: #d4a953;
        }

        .report-page-container {
          background: var(--cream);
          color: var(--ink);
          min-height: 100vh;
          font-family: 'DM Sans', sans-serif;
        }

        .report-header {
          background: var(--espresso);
          padding: 18px 28px 14px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 3px solid var(--gold);
        }
        .brand { display: flex; flex-direction: column; align-items: center; text-decoration: none; gap: 4px; }
        .brand-main { display: flex; align-items: center; gap: 10px; }
        .brand-dot {
          width: 28px; height: 28px; border-radius: 50%;
          background: var(--gold);
          display: flex; align-items: center; justify-content: center;
          font-size: 13px; color: var(--espresso); font-weight: 700;
        }
        .brand-name {
          font-family: 'Playfair Display', serif;
          color: var(--paper);
          font-size: 17px;
          letter-spacing: 0.02em;
        }
        .brand-name span { color: var(--gold-light); }
        .brand-wellness-index {
          font-size: 9px; font-weight: 700; color: var(--gold); text-transform: uppercase; letter-spacing: 0.15em;
        }
        .brand-attribution {
          font-family: 'DM Mono', monospace;
          font-size: 7px;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          color: var(--gold-light);
          opacity: 0.4;
          margin-top: 20px;
        }
        .report-meta {
          text-align: right;
          color: var(--gold-light);
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.08em;
          line-height: 1.6;
          font-family: 'DM Mono', monospace;
          opacity: 0.8;
        }

        .report-body {
          max-width: 780px;
          margin: 0 auto;
          padding: 28px 20px 60px;
        }

        .report-title-row { display: flex; align-items: baseline; gap: 12px; margin-bottom: 6px; }
        .report-style-label {
          font-family: 'DM Mono', monospace; font-size: 9px; letter-spacing: 0.18em;
          color: var(--gold); text-transform: uppercase; background: var(--espresso);
          padding: 3px 8px; border-radius: 2px;
        }
        .report-date { font-family: 'DM Mono', monospace; font-size: 10px; color: var(--warm-mid); letter-spacing: 0.1em; }
        .report-main-title {
          font-family: 'Playfair Display', serif; font-size: 28px; font-weight: 700;
          color: var(--espresso); margin-bottom: 22px; line-height: 1.2;
          border-bottom: 1px solid #d4c4a8; padding-bottom: 14px;
        }

        .profile-card {
          background: white; border-radius: 14px; padding: 22px;
          display: grid; grid-template-columns: 100px 1fr; gap: 20px;
          align-items: start; margin-bottom: 22px; box-shadow: 0 2px 12px rgba(45,31,14,0.08);
          border: 1px solid #e8dcc8; position: relative; overflow: hidden;
        }
        .profile-card::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0; height: 4px;
          background: linear-gradient(90deg, var(--gold), var(--amber), var(--gold-light));
        }

        .pet-avatar {
          width: 100px; height: 100px; border-radius: 12px; overflow: hidden;
          background: var(--cream); border: 2px solid var(--gold-light);
          display: flex; align-items: center; justify-content: center; position: relative;
        }
        .avatar-breed-badge {
          position: absolute; bottom: -1px; left: 0; right: 0;
          background: var(--espresso); color: var(--gold-light); font-size: 8px;
          text-align: center; padding: 3px 0; font-family: 'DM Mono', monospace; letter-spacing: 0.06em;
        }

        .pet-vitals { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
        .vital-chip { background: var(--cream); border-radius: 8px; padding: 7px 10px; border: 1px solid #e0d4bc; }
        .vital-label { font-size: 9px; text-transform: uppercase; letter-spacing: 0.1em; color: var(--warm-mid); font-weight: 600; font-family: 'DM Mono', monospace; margin-bottom: 2px; }
        .vital-value { font-size: 14px; font-weight: 600; color: var(--espresso); }
        .vital-sub { font-size: 9px; color: var(--warm-mid); margin-top: 1px; }

        .section-heading { display: flex; align-items: center; gap: 10px; margin: 24px 0 14px; }
        .section-heading-line { flex: 1; height: 1px; background: linear-gradient(90deg, #d4c4a8, transparent); }
        .section-heading-text { font-family: 'Playfair Display', serif; font-size: 13px; font-weight: 600; color: var(--espresso); letter-spacing: 0.04em; white-space: nowrap; }
        .section-heading-icon { width: 22px; height: 22px; background: var(--espresso); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 11px; }

        .nutrition-card { background: white; border-radius: 14px; padding: 22px; margin-bottom: 16px; border: 1px solid #e8dcc8; }
        .nutrition-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; align-items: start; }
        .pie-title { font-size: 10px; text-transform: uppercase; letter-spacing: 0.12em; color: var(--warm-mid); font-family: 'DM Mono', monospace; font-weight: 500; text-align: center; margin-bottom: 14px; }
        .pie-svg-wrap { position: relative; width: 140px; margin: 0 auto; }
        .pie-center-label { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); text-align: center; }
        .pie-center-pct { font-family: 'Playfair Display', serif; font-size: 20px; font-weight: 700; color: var(--espresso); line-height: 1; }
        .pie-center-sub { font-size: 8px; color: var(--warm-mid); text-transform: uppercase; letter-spacing: 0.1em; font-family: 'DM Mono', monospace; }

        .legend { display: flex; flex-direction: column; gap: 7px; width: 100%; }
        .legend-item { display: flex; align-items: center; gap: 8px; padding: 6px 10px; border-radius: 7px; background: var(--cream); border: 1px solid transparent; }
        .legend-dot { width: 10px; height: 10px; border-radius: 3px; }
        .legend-name { font-size: 11px; font-weight: 500; color: var(--espresso); flex: 1; }
        .legend-pct { font-family: 'DM Mono', monospace; font-size: 12px; font-weight: 500; color: var(--espresso); }

        .hydration-card { background: white; border-radius: 14px; padding: 22px; margin-bottom: 16px; border: 1px solid #e8dcc8; }
        .hydra-track { height: 18px; border-radius: 9px; overflow: hidden; display: flex; margin-bottom: 10px; position: relative; }
        .hydra-segment.hydrated { background: linear-gradient(90deg, #1a6bd4, #2a7de1); flex: 33; }
        .hydra-segment.balanced { background: linear-gradient(90deg, #34a85a, #4ec27a); flex: 34; }
        .hydra-segment.dehy { background: linear-gradient(90deg, #e07b2a, #f0943a); flex: 33; }
        .hydra-needle { position: absolute; top: -10px; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; }
        .hydra-needle-dot { width: 16px; height: 16px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.2); background: var(--espresso); }

        .breed-journal-card { background: var(--espresso); border-radius: 14px; padding: 24px; margin-bottom: 16px; position: relative; overflow: hidden; }
        .breed-journal-eyebrow { font-family: 'DM Mono', monospace; font-size: 9px; letter-spacing: 0.18em; text-transform: uppercase; color: var(--gold); margin-bottom: 10px; }
        .breed-journal-title { font-family: 'Playfair Display', serif; font-size: 19px; font-weight: 700; color: var(--paper); margin-bottom: 14px; }
        .breed-journal-body { font-size: 13px; line-height: 1.75; color: #c8b89a; }

        .actions-tray { position: fixed; bottom: 20px; right: 20px; display: flex; gap: 10px; z-index: 100; }

        @media (max-width: 520px) {
          .nutrition-grid { grid-template-columns: 1fr; }
          .pet-vitals { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>

      <header className="report-header">
        <Link href="/" className="brand">
          <div className="brand-main">
            <div className="brand-dot">E</div>
            <div className="brand-name">Evuro<span>Insight</span></div>
          </div>
          <span className="brand-wellness-index">Daily Wellness Index</span>
          <span className="brand-attribution">Design by Maximuseneca</span>
        </Link>
        <div className="report-meta">
          WELLNESS JOURNAL · REPORT<br />
          GENERATED {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }).toUpperCase()}
        </div>
      </header>

      <main className="report-body">
        <div className="report-title-row">
          <span className="report-style-label">Wellness Journal</span>
          <span className="report-date">SESSION: 4A2F_HYDRA</span>
        </div>
        <h1 className="report-main-title">Nutritional & Wellness Report</h1>

        <div className="profile-card">
          <div className="pet-avatar">
            <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              <ellipse cx="40" cy="52" rx="22" ry="16" fill="#c9841a"/>
              <circle cx="40" cy="28" r="16" fill="#d4922a"/>
              <ellipse cx="27" cy="32" rx="8" ry="12" fill="#b87520" transform="rotate(-15 27 32)"/>
              <ellipse cx="53" cy="32" rx="8" ry="12" fill="#b87520" transform="rotate(15 53 32)"/>
              <ellipse cx="40" cy="34" rx="9" ry="6" fill="#e8a84a"/>
              <ellipse cx="40" cy="31" rx="4" ry="2.5" fill="#2d1f0e"/>
              <circle cx="33" cy="25" r="4" fill="#2d1f0e"/>
              <circle cx="47" cy="25" r="4" fill="#2d1f0e"/>
              <circle cx="34" cy="24" r="1.5" fill="white"/>
              <circle cx="48" cy="24" r="1.5" fill="white"/>
              <path d="M58 45 Q72 36 68 28" stroke="#c9841a" strokeWidth="5" strokeLinecap="round" fill="none"/>
            </svg>
            <div className="avatar-breed-badge">BULLDOG</div>
          </div>

          <div className="pet-info">
            <h2 className="text-2xl font-bold font-playfair text-espresso mb-1">Hydra</h2>
            <p className="text-xs text-warm-mid uppercase tracking-widest font-bold mb-4">English Bulldog · Female · 3 yrs</p>
            <div className="pet-vitals">
              <div className="vital-chip">
                <div className="vital-label">Metabolic</div>
                <div className="vital-value">82%</div>
                <div className="vital-sub">Stable</div>
              </div>
              <div className="vital-chip">
                <div className="vital-label">Specific G.</div>
                <div className="vital-value">1.024</div>
                <div className="vital-sub">Optimal</div>
              </div>
              <div className="vital-chip">
                <div className="vital-label">Protein</div>
                <div className="vital-value">High</div>
                <div className="vital-sub">Equilibrium</div>
              </div>
              <div className="vital-chip">
                <div className="vital-label">Fibre</div>
                <div className="vital-value">Norm.</div>
                <div className="vital-sub">Resilient</div>
              </div>
            </div>
          </div>
        </div>

        <div className="section-heading">
          <div className="section-heading-icon text-white">🥩</div>
          <div className="section-heading-text">Nutrient Composition</div>
          <div className="section-heading-line"></div>
        </div>

        <div className="nutrition-card">
          <div className="nutrition-grid">
            <div className="pie-wrap">
              <div className="pie-title">Food Conversion Rate</div>
              <div className="pie-svg-wrap">
                <svg width="140" height="140" viewBox="0 0 140 140">
                  <circle cx="70" cy="70" r="52" fill="none" stroke="#f3ede3" strokeWidth="22"/>
                  <circle cx="70" cy="70" r="52" fill="none" stroke="var(--pie-protein)" strokeWidth="22" strokeDasharray="111.1 215.6" strokeDashoffset="0" transform="rotate(-90 70 70)"/>
                  <circle cx="70" cy="70" r="52" fill="none" stroke="var(--pie-fat)" strokeWidth="22" strokeDasharray="71.9 254.8" strokeDashoffset="-111.1" transform="rotate(-90 70 70)"/>
                  <circle cx="70" cy="70" r="52" fill="none" stroke="var(--pie-carb)" strokeWidth="22" strokeDasharray="65.3 261.4" strokeDashoffset="-183.0" transform="rotate(-90 70 70)"/>
                </svg>
                <div className="pie-center-label">
                  <span className="pie-center-pct">92%</span>
                  <span className="pie-center-sub">Absorb</span>
                </div>
              </div>
            </div>
            <div className="legend">
              <div className="legend-item">
                <div className="legend-dot bg-[var(--pie-protein)]"></div>
                <span className="legend-name">Protein Synthesis</span>
                <span className="legend-pct">34%</span>
              </div>
              <div className="legend-item">
                <div className="legend-dot bg-[var(--pie-fat)]"></div>
                <span className="legend-name">Lipid Density</span>
                <span className="legend-pct">22%</span>
              </div>
              <div className="legend-item">
                <div className="legend-dot bg-[var(--pie-carb)]"></div>
                <span className="legend-name">Complex Carbohydrate</span>
                <span className="legend-pct">20%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="section-heading">
          <div className="section-heading-icon text-white">💧</div>
          <div className="section-heading-text">Hydration Intelligence</div>
          <div className="section-heading-line"></div>
        </div>

        <div className="hydration-card">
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
          <p className="text-sm text-espresso/70 mt-6 leading-relaxed">
            Hydra is maintaining an <strong>Optimal Baseline</strong>. Specific gravity markers are trending toward the high-normal range, suggesting perfect hydration for current activity levels.
          </p>
        </div>

        <div className="breed-journal-card">
          <div className="breed-journal-eyebrow">AI Breed Contextualization</div>
          <h3 className="breed-journal-title">Metabolic Adaptations for Bulldogs</h3>
          <p className="breed-journal-body">
            NIR scanning has identified a consistent amino acid profile. For a breed like the <strong>English Bulldog</strong>, protein processing is in high equilibrium. Based on current trends, maintain the feeding schedule but monitor for exertion spikes during afternoon walks. 
            <br /><br />
            Metabolic markers show efficient caloric burn relative to exertion. No evidence of insulin resistance detected.
          </p>
        </div>

        <footer className="flex flex-col border-t border-d4c4a8 mt-12 pt-6">
          <div className="flex justify-between items-center w-full">
            <p className="text-[10px] text-warm-mid font-mono uppercase tracking-widest">© 2025 EVURO INC · CONFIDENTIAL REPORT</p>
            <Link href="/" className="text-xs font-playfair italic text-espresso">Evuro<span>Insight</span></Link>
          </div>
          <p className="text-[7px] text-warm-mid font-mono uppercase tracking-[0.2em] mt-10 opacity-30">Design by Maximuseneca</p>
        </footer>
      </main>

      <div className="actions-tray">
        <Button 
          variant="outline"
          asChild
          className="rounded-full bg-white/80 backdrop-blur-sm border-espresso/10 hover:bg-white"
        >
          <Link href="/"><ArrowLeft className="mr-2" size={16} /> Dashboard</Link>
        </Button>
        
        {!selectedStyle ? (
          <Button 
            onClick={() => setIsStyleSelectorOpen(true)}
            className="rounded-full bg-espresso hover:bg-espresso/90 text-gold-light font-bold"
          >
            <FileText className="mr-2" size={18} /> Choose Style
          </Button>
        ) : (
          <DropdownMenu defaultOpen={true}>
            <DropdownMenuTrigger asChild>
              <Button className="rounded-full bg-espresso hover:bg-espresso/90 text-gold-light font-bold">
                <Download className="mr-2" size={18} /> Share {selectedStyle} Report
                <ChevronDown className="ml-2 opacity-50" size={16} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[240px] bg-white border-cream">
              <DropdownMenuItem onClick={() => handleShare('Email')} className="h-11 cursor-pointer">
                <Mail className="mr-3 h-4 w-4 text-amber-600" /> Share via Email
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleShare('SMS')} className="h-11 cursor-pointer">
                <MessageSquare className="mr-3 h-4 w-4 text-amber-600" /> Share via SMS
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleShare('Vet')} className="h-11 cursor-pointer">
                <Stethoscope className="mr-3 h-4 w-4 text-amber-600" /> Send to Veterinarian
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-cream" />
              <DropdownMenuItem onClick={() => handleShare('Printer')} className="h-11 cursor-pointer">
                <Printer className="mr-3 h-4 w-4 text-amber-600" /> Print Full Report
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-cream" />
              <DropdownMenuItem onClick={() => setSelectedStyle(null)} className="h-10 cursor-pointer italic text-xs justify-center opacity-50">
                Change Style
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
