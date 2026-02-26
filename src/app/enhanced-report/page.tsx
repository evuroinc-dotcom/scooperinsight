'use client';

import React, { useState, useEffect } from 'react';
import { 
  Leaf, 
  Droplets, 
  Activity, 
  ChevronDown, 
  TrendingUp, 
  AlertCircle, 
  ArrowLeft,
  LayoutGrid,
  Mail,
  MessageSquare,
  Stethoscope,
  Printer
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

export default function EnhancedReportPage() {
  const [activeTab, setActiveTab] = useState('protein');
  const [isLoaded, setIsLoaded] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleShare = (method: string) => {
    toast({
      title: method === 'Printer' ? 'Connecting to printer...' : `Sharing via ${method}...`,
      description: "Your Nutrition Intelligence Journal is being prepared for export.",
    });
  };

  return (
    <div className="nutrition-page-wrapper">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,700;1,9..144,400&family=Inter:wght@300;400;500;600;700&display=swap');

        :root {
          --nutri-bg: #0a0c10;
          --nutri-surface: #12151c;
          --nutri-accent: #f4651e;
          --nutri-text: #f0f2f8;
          --nutri-muted: #7b8099;
          --nutri-border: rgba(255,255,255,0.08);
          --nutri-green: #2de08a;
          --nutri-amber: #f5a623;
        }

        .nutrition-page-wrapper {
          background: var(--nutri-bg);
          color: var(--nutri-text);
          min-height: 100vh;
          font-family: 'Inter', sans-serif;
          overflow-x: hidden;
        }

        /* ── HEADER ── */
        .nt-header {
          padding: 40px 24px 60px;
          background: linear-gradient(180deg, #161b26 0%, var(--nutri-bg) 100%);
          position: relative;
          overflow: hidden;
        }
        .nt-header::before {
          content: '';
          position: absolute; top: -100px; right: -50px;
          width: 400px; height: 400px;
          background: radial-gradient(circle, rgba(244,101,30,0.1) 0%, transparent 70%);
          pointer-events: none;
        }

        .nt-nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 40px;
          position: relative; z-index: 10;
        }
        .nt-back {
          display: flex; align-items: center; gap: 8px;
          color: var(--nutri-muted); text-decoration: none;
          font-size: 14px; font-weight: 500; transition: .2s;
        }
        .nt-back:hover { color: var(--nutri-text); }

        .nt-title-group { position: relative; z-index: 10; }
        .nt-eyebrow {
          font-family: 'Inter', sans-serif;
          text-transform: uppercase; letter-spacing: 4px;
          font-size: 12px; color: var(--nutri-accent);
          margin-bottom: 12px; font-weight: 700;
        }
        .nt-main-title {
          font-family: 'Fraunces', serif;
          font-size: clamp(32px, 8vw, 56px);
          font-weight: 300; font-style: italic; line-height: 1.1;
        }
        .nt-main-title strong { font-weight: 700; font-style: normal; }

        /* ── SUMMARY GRID ── */
        .nt-container {
          max-width: 1200px; margin: 0 auto; padding: 0 24px 100px;
          margin-top: -30px; position: relative; z-index: 20;
        }

        .summary-grid {
          display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px; margin-bottom: 40px;
        }

        .summary-card {
          background: var(--nutri-surface);
          border: 1px solid var(--nutri-border);
          border-radius: 24px; padding: 28px;
          transition: transform .3s ease, border-color .3s ease;
        }
        .summary-card:hover { transform: translateY(-5px); border-color: rgba(244,101,30,0.3); }

        .card-head { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px; }
        .card-icon {
          width: 48px; height: 48px; border-radius: 14px;
          display: flex; align-items: center; justify-content: center;
          background: rgba(255,255,255,0.03); color: var(--nutri-accent);
        }
        .card-badge {
          font-size: 10px; font-weight: 700; text-transform: uppercase;
          padding: 4px 10px; border-radius: 20px; letter-spacing: 1px;
        }
        .badge-green { background: rgba(45,224,138,0.1); color: var(--nutri-green); }
        .badge-amber { background: rgba(245,166,35,0.1); color: var(--nutri-amber); }

        .card-val { font-size: 36px; font-weight: 700; margin-bottom: 4px; }
        .card-label { font-size: 14px; color: var(--nutri-muted); margin-bottom: 16px; }
        .card-desc { font-size: 13px; color: var(--nutri-muted); line-height: 1.6; }

        /* ── DETAILED SECTION ── */
        .detail-section {
          background: var(--nutri-surface);
          border: 1px solid var(--nutri-border);
          border-radius: 32px; overflow: hidden;
        }
        .detail-tabs {
          display: flex; border-bottom: 1px solid var(--nutri-border);
          background: rgba(255,255,255,0.02);
        }
        .detail-tab {
          flex: 1; padding: 20px; text-align: center; cursor: pointer;
          font-size: 14px; font-weight: 600; color: var(--nutri-muted);
          transition: .2s; border-right: 1px solid var(--nutri-border);
        }
        .detail-tab:last-child { border-right: none; }
        .detail-tab.active { background: var(--nutri-surface); color: var(--nutri-text); }
        .detail-tab.active::after {
          content: ''; display: block; width: 40px; height: 2px;
          background: var(--nutri-accent); margin: 8px auto 0;
        }

        .detail-content { padding: 40px; display: grid; grid-template-columns: 1fr 1fr; gap: 60px; }
        @media (max-width: 900px) { .detail-content { grid-template-columns: 1fr; } }

        .detail-visual { position: relative; }
        .visual-circle {
          width: 240px; height: 240px; border-radius: 50%;
          border: 2px solid var(--nutri-border); margin: 0 auto;
          display: flex; align-items: center; justify-content: center;
          position: relative;
        }
        .visual-ring {
          position: absolute; inset: -10px; border-radius: 50%;
          border: 4px solid transparent; border-top-color: var(--nutri-accent);
          animation: spin 4s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        .detail-text { }
        .detail-title { font-family: 'Fraunces', serif; font-size: 28px; margin-bottom: 20px; }
        .detail-body { color: var(--nutri-muted); line-height: 1.8; font-size: 15px; margin-bottom: 24px; }

        .insight-pill {
          background: rgba(255,255,255,0.03); border-radius: 16px; padding: 16px;
          display: flex; gap: 12px; align-items: flex-start;
        }
        .insight-ico { color: var(--nutri-accent); flex-shrink: 0; }
        .insight-msg { font-size: 13px; line-height: 1.5; }

        .fade-up { animation: fadeUp .8s cubic-bezier(.22,1,.36,1) both; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      <header className="nt-header">
        <div className="nt-container">
          <nav className="nt-nav">
            <Link href="/" className="nt-back">
              <ArrowLeft size={18} />
              Return to Dashboard
            </Link>
            <div className="flex gap-4">
               <div className="px-4 py-2 bg-white/5 rounded-full text-xs font-mono text-white/40">
                PET_ID: 4A2F_HYDRA
              </div>
            </div>
          </nav>

          <div className="nt-title-group fade-up">
            <p className="nt-eyebrow">Metabolic Analysis</p>
            <h1 className="nt-main-title">
              Nutrition <strong>Intelligence</strong> Journal
            </h1>
          </div>
        </div>
      </header>

      <main className="nt-container">
        <div className="summary-grid">
          <div className="summary-card fade-up" style={{ animationDelay: '0.1s' }}>
            <div className="card-head">
              <div className="card-icon"><Leaf size={24} /></div>
              <div className="card-badge badge-green">Balanced</div>
            </div>
            <div className="card-val">75%</div>
            <div className="card-label">Metabolic Load</div>
            <p className="card-desc">Current protein synthesis markers are stable. No significant metabolic stress detected in the last 24h.</p>
          </div>

          <div className="summary-card fade-up" style={{ animationDelay: '0.2s' }}>
            <div className="card-head">
              <div className="card-icon"><Droplets size={24} /></div>
              <div className="card-badge badge-amber">Slight Deviation</div>
            </div>
            <div className="card-val">1.024</div>
            <div className="card-label">Specific Gravity</div>
            <p className="card-desc">Urine concentration is trending slightly higher. Recommend increasing hydration frequency during walks.</p>
          </div>

          <div className="summary-card fade-up" style={{ animationDelay: '0.3s' }}>
            <div className="card-head">
              <div className="card-icon"><Activity size={24} /></div>
              <div className="card-badge badge-green">Optimal</div>
            </div>
            <div className="card-val">92%</div>
            <div className="card-label">Absorption Efficiency</div>
            <p className="card-desc">High bio-availability of current diet detected. Nutrient absorption is performing at peak capacity.</p>
          </div>
        </div>

        <div className="detail-section fade-up" style={{ animationDelay: '0.4s' }}>
          <div className="detail-tabs">
            <div 
              className={`detail-tab ${activeTab === 'protein' ? 'active' : ''}`}
              onClick={() => setActiveTab('protein')}
            >
              Protein Synthesis
            </div>
            <div 
              className={`detail-tab ${activeTab === 'fiber' ? 'active' : ''}`}
              onClick={() => setActiveTab('fiber')}
            >
              Fiber & Digestion
            </div>
            <div 
              className={`detail-tab ${activeTab === 'metabolic' ? 'active' : ''}`}
              onClick={() => setActiveTab('metabolic')}
            >
              Metabolic Rate
            </div>
          </div>

          <div className="detail-content">
            <div className="detail-visual">
              <div className="visual-circle">
                <div className="visual-ring"></div>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-1">82</div>
                  <div className="text-[10px] uppercase tracking-widest text-white/40 font-mono">Score</div>
                </div>
              </div>
              <div className="mt-12 space-y-4">
                <div className="flex justify-between text-xs font-mono text-white/30 border-b border-white/5 pb-2">
                  <span>BASELINE COMPARISON</span>
                  <span>+4.2%</span>
                </div>
                <div className="flex justify-between text-xs font-mono text-white/30 border-b border-white/5 pb-2">
                  <span>MARKER CONFIDENCE</span>
                  <span>HIGH (0.94)</span>
                </div>
              </div>
            </div>

            <div className="detail-text">
              <h2 className="detail-title">
                {activeTab === 'protein' && 'Optimizing Protein Intake'}
                {activeTab === 'fiber' && 'Gastrointestinal Resilience'}
                {activeTab === 'metabolic' && 'Resting Energy Expenditure'}
              </h2>
              <p className="detail-body">
                {activeTab === 'protein' && "ScooperLeash NIR scanning has identified a consistent amino acid profile. Hydra's protein processing is currently in a state of high equilibrium, which is ideal for a 3-year-old French Bulldog."}
                {activeTab === 'fiber' && "Fiber fermentation indicators are healthy. The current balance of soluble vs insoluble fiber is providing excellent gut motility and supporting a diverse microbiome."}
                {activeTab === 'metabolic' && "Hydra's metabolic markers show efficient caloric burn relative to exertion. There is no evidence of insulin resistance or metabolic slowdown in the recent telemetry."}
              </p>

              <div className="insight-pill">
                <div className="insight-ico"><AlertCircle size={20} /></div>
                <div className="insight-msg">
                  <strong>AI Insight:</strong> Based on the {activeTab} data, we suggest maintaining the current feeding schedule but monitoring hydration levels closely if activity increases.
                </div>
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="mt-8 w-full py-4 border border-white/10 rounded-2xl hover:bg-white/5 transition-all text-sm font-semibold flex items-center justify-center gap-2">
                    Download PDF Analysis
                    <ChevronDown size={16} className="opacity-50" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="center" className="w-[300px]">
                  <DropdownMenuItem onClick={() => handleShare('Email')} className="py-3 cursor-pointer">
                    <Mail className="mr-3 h-4 w-4" />
                    <span>Share to Email</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleShare('SMS')} className="py-3 cursor-pointer">
                    <MessageSquare className="mr-3 h-4 w-4" />
                    <span>Share via SMS</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleShare('Vet')} className="py-3 cursor-pointer">
                    <Stethoscope className="mr-3 h-4 w-4" />
                    <span>Send to Vet</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => handleShare('Printer')} className="py-3 cursor-pointer">
                    <Printer className="mr-3 h-4 w-4" />
                    <span>Print Report</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
