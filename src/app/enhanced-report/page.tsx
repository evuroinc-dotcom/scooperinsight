'use client';

import React, { useState } from 'react';
import { 
  Leaf, 
  Droplets, 
  Activity, 
  ChevronDown, 
  AlertCircle, 
  ArrowLeft,
  Mail,
  MessageSquare,
  Stethoscope,
  Printer,
  Download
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

const LogoMini = () => (
  <svg width="80" height="26" viewBox="0 0 250 80" className="text-amber-900" fill="currentColor">
    <text x="10" y="55" fontFamily="serif" fontSize="45" fontWeight="bold" letterSpacing="2">
      <tspan>E</tspan><tspan>V</tspan><tspan>U</tspan><tspan>R</tspan><tspan>O</tspan>
    </text>
    <line x1="10" y1="65" x2="180" y2="65" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export default function EnhancedReportPage() {
  const [activeTab, setActiveTab] = useState('protein');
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
    <div className="nutrition-page-wrapper">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,700;1,9..144,400&display=swap');

        :root {
          --nutri-bg: #fffcf0;
          --nutri-surface: #ffffff;
          --nutri-accent: #f59e0b;
          --nutri-text: #451a03;
          --nutri-muted: #92400e;
          --nutri-border: rgba(146, 64, 14, 0.08);
          --nutri-green: #10b981;
        }

        .nutrition-page-wrapper {
          background: var(--nutri-bg);
          color: var(--nutri-text);
          min-height: 100vh;
          font-family: 'Inter', sans-serif;
        }

        .nt-header {
          padding: 60px 24px 80px;
          background: linear-gradient(180deg, #fef3c7 0%, var(--nutri-bg) 100%);
          position: relative;
        }

        .nt-container {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 24px 100px;
        }

        .fraunces { font-family: 'Fraunces', serif; }

        .summary-card {
          background: var(--nutri-surface);
          border: 1px solid var(--nutri-border);
          border-radius: 24px;
          padding: 32px;
          box-shadow: 0 4px 24px rgba(146, 64, 14, 0.04);
          transition: all 0.3s ease;
        }
        .summary-card:hover { transform: translateY(-5px); box-shadow: 0 12px 40px rgba(146, 64, 14, 0.08); }

        .detail-section {
          background: var(--nutri-surface);
          border: 1px solid var(--nutri-border);
          border-radius: 32px;
          overflow: hidden;
          margin-top: 40px;
          box-shadow: 0 4px 30px rgba(146, 64, 14, 0.05);
        }

        .tab-btn {
          flex: 1; padding: 24px; text-align: center; cursor: pointer;
          font-weight: 600; color: var(--nutri-muted); border-bottom: 2px solid transparent;
          transition: all 0.3s;
        }
        .tab-btn.active { color: var(--nutri-text); border-bottom-color: var(--nutri-accent); background: rgba(245, 158, 11, 0.05); }
      `}</style>

      <header className="nt-header">
        <div className="nt-container">
          <nav className="flex justify-between items-center mb-12">
            <Link href="/" className="hover:opacity-80 transition-opacity">
              <LogoMini />
            </Link>
            <div className="flex items-center gap-6">
              <Link href="/" className="flex items-center gap-2 text-sm font-medium text-amber-900/60 hover:text-amber-900 transition-all">
                <ArrowLeft size={16} /> Return to Home
              </Link>
              <div className="px-4 py-1.5 bg-amber-900/5 rounded-full font-mono text-[10px] tracking-widest text-amber-900/40">
                SESSION_ID: 4A2F_HYDRA
              </div>
            </div>
          </nav>
          
          <p className="text-[12px] uppercase tracking-[4px] text-amber-600 font-bold mb-4">Metabolic Analysis</p>
          <h1 className="fraunces text-5xl md:text-7xl font-light italic leading-tight text-amber-950">
            Nutrition <span className="font-bold not-italic">Intelligence</span> Journal
          </h1>
        </div>
      </header>

      <main className="nt-container -mt-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="summary-card">
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center text-green-600">
                <Leaf size={24} />
              </div>
              <span className="text-[10px] font-bold px-3 py-1 bg-green-100 text-green-700 rounded-full">Optimal</span>
            </div>
            <div className="text-4xl font-bold mb-1">75%</div>
            <p className="text-sm text-amber-900/40 mb-4 uppercase tracking-wider font-bold">Metabolic Load</p>
            <p className="text-xs text-amber-900/60 leading-relaxed">Current protein synthesis markers are stable. No metabolic stress detected.</p>
          </div>

          <div className="summary-card">
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600">
                <Droplets size={24} />
              </div>
              <span className="text-[10px] font-bold px-3 py-1 bg-orange-100 text-orange-700 rounded-full">Caution</span>
            </div>
            <div className="text-4xl font-bold mb-1">1.024</div>
            <p className="text-sm text-amber-900/40 mb-4 uppercase tracking-wider font-bold">Specific Gravity</p>
            <p className="text-xs text-amber-900/60 leading-relaxed">Concentration is trending higher. Recommend increasing frequency of hydration.</p>
          </div>

          <div className="summary-card">
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
                <Activity size={24} />
              </div>
              <span className="text-[10px] font-bold px-3 py-1 bg-blue-100 text-blue-700 rounded-full">High</span>
            </div>
            <div className="text-4xl font-bold mb-1">92%</div>
            <p className="text-sm text-amber-900/40 mb-4 uppercase tracking-wider font-bold">Absorption Rate</p>
            <p className="text-xs text-amber-900/60 leading-relaxed">High bio-availability of current diet. Nutrient uptake is performing at peak capacity.</p>
          </div>
        </div>

        <div className="detail-section">
          <div className="flex border-b border-amber-900/5">
            <div className={`tab-btn ${activeTab === 'protein' ? 'active' : ''}`} onClick={() => setActiveTab('protein')}>Protein Synthesis</div>
            <div className={`tab-btn ${activeTab === 'fiber' ? 'active' : ''}`} onClick={() => setActiveTab('fiber')}>Fiber & Digestion</div>
            <div className={`tab-btn ${activeTab === 'metabolic' ? 'active' : ''}`} onClick={() => setActiveTab('metabolic')}>Metabolic Rate</div>
          </div>
          
          <div className="p-10 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-square max-w-[320px] mx-auto">
              <div className="absolute inset-0 rounded-full border-2 border-amber-900/5 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl font-bold mb-1 text-amber-950">82</div>
                  <div className="text-[10px] uppercase tracking-[4px] text-amber-900/30 font-mono">Score</div>
                </div>
              </div>
              <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-amber-500 animate-spin" style={{ animationDuration: '4s' }}></div>
            </div>

            <div>
              <h2 className="fraunces text-4xl mb-6 text-amber-950">
                {activeTab === 'protein' && 'Optimizing Intake'}
                {activeTab === 'fiber' && 'GI Resilience'}
                {activeTab === 'metabolic' && 'Resting Expenditure'}
              </h2>
              <p className="text-amber-900/70 leading-relaxed mb-8 text-lg">
                {activeTab === 'protein' && "NIR scanning has identified a consistent amino acid profile. Protein processing is in high equilibrium, ideal for a 3-year-old Bulldog."}
                {activeTab === 'fiber' && "Fermentation indicators are healthy. The current balance of soluble fiber is supporting a diverse microbiome."}
                {activeTab === 'metabolic' && "Metabolic markers show efficient caloric burn relative to exertion. No evidence of insulin resistance detected."}
              </p>
              
              <div className="p-6 bg-amber-50 rounded-2xl flex gap-4 items-start mb-8 border border-amber-100">
                <AlertCircle className="text-amber-600 shrink-0" size={20} />
                <p className="text-xs text-amber-900/60 leading-relaxed">
                  <strong className="text-amber-900">AI Insight:</strong> Based on the current trend, maintain your feeding schedule but monitor for exertion spikes in the afternoon.
                </p>
              </div>

              {!selectedStyle ? (
                <Button 
                  onClick={() => setIsStyleSelectorOpen(true)}
                  className="w-full h-14 rounded-2xl bg-amber-600 hover:bg-amber-500 font-bold text-lg text-white shadow-lg shadow-amber-600/10"
                >
                  <Download className="mr-2" size={20} />
                  Choose Report Style
                </Button>
              ) : (
                <DropdownMenu defaultOpen={true}>
                  <DropdownMenuTrigger asChild>
                    <Button className="w-full h-14 rounded-2xl bg-amber-600 hover:bg-amber-500 font-bold text-lg text-white shadow-lg shadow-amber-600/10">
                      <Download className="mr-2" size={20} />
                      Share {selectedStyle} Report
                      <ChevronDown className="ml-2 opacity-50" size={16} />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="center" className="w-[280px] p-2 bg-white border-amber-100">
                    <DropdownMenuItem onClick={() => handleShare('Email')} className="h-12 cursor-pointer rounded-lg text-amber-950 hover:bg-amber-50">
                      <Mail className="mr-3 h-4 w-4 text-amber-600" /> Share via Email
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleShare('SMS')} className="h-12 cursor-pointer rounded-lg text-amber-950 hover:bg-amber-50">
                      <MessageSquare className="mr-3 h-4 w-4 text-amber-600" /> Share via SMS
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleShare('Vet')} className="h-12 cursor-pointer rounded-lg text-amber-950 hover:bg-amber-50">
                      <Stethoscope className="mr-3 h-4 w-4 text-amber-600" /> Send to Veterinarian
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className="bg-amber-100" />
                    <DropdownMenuItem onClick={() => handleShare('Printer')} className="h-12 cursor-pointer rounded-lg text-amber-950 hover:bg-amber-50">
                      <Printer className="mr-3 h-4 w-4 text-amber-600" /> Print Full Report
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className="bg-amber-100" />
                    <DropdownMenuItem onClick={() => setSelectedStyle(null)} className="h-10 cursor-pointer rounded-lg text-amber-900/40 italic text-xs justify-center hover:bg-amber-50">
                      Change Report Style
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>
          </div>
        </div>
      </main>

      <ReportStyleSelector 
        isOpen={isStyleSelectorOpen}
        onClose={() => setIsStyleSelectorOpen(false)}
        onSelect={handleStyleSelect}
      />
    </div>
  );
}