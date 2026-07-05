'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { ScanPipeline } from '@/components/ScanPipeline';

export default function CheckDataPage() {
  const [petData, setPetData] = useState({ id: 'pet_123', name: 'ISAAC' });

  useEffect(() => {
    const saved = localStorage.getItem('si_pet');
    if (saved) {
      const p = JSON.parse(saved);
      setPetData({ id: p.id, name: p.name.toUpperCase() });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#060b0d] text-[#d0e8e4] font-mono selection:bg-[#00e5c8]/30 overflow-x-hidden pb-20">
      <nav className="w-full flex justify-between items-center px-6 py-4 border-b border-[#00e5c8]/12 sticky top-0 bg-[#060b0d]/90 backdrop-blur-md z-[100]">
        <div className="flex flex-col">
          <span className="font-syne text-[13px] font-extrabold tracking-widest uppercase text-white">
            SCOOP<span className="text-[#00e5c8]">ER</span>LEASH
          </span>
          <span className="text-[9px] text-[#6a9090] mt-1 tracking-tighter uppercase font-bold flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00e5c8] shadow-[0_0_8px_#00e5c8] animate-pulse" />
            SESSION_PRO_SYNC
          </span>
        </div>
        <Link href="/" className="text-[#6a9090] hover:text-[#00e5c8] transition-colors">
          <ArrowLeft size={18} />
        </Link>
      </nav>

      <main className="max-w-[480px] mx-auto p-6 space-y-12 pt-12">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-syne font-extrabold text-white tracking-tight uppercase">Data Pipeline Ingress</h1>
          <p className="text-[10px] text-[#6a9090] leading-relaxed max-w-[280px] mx-auto uppercase tracking-widest font-bold">
            Establishing hardware link via Web Bluetooth. Ensure your device is powered on.
          </p>
        </div>

        <ScanPipeline 
          petId={petData.id} 
          petName={petData.name}
          onInsightReady={(insight) => {
            console.log("Health insight generated:", insight);
          }}
        />

        <div className="pt-8 border-t border-[#00e5c8]/10 text-center">
           <Link href="/enhanced-report" className="text-[10px] font-bold text-[#00e5c8] uppercase tracking-widest hover:text-white transition-colors">
             Open Full Wellness Journal →
           </Link>
        </div>
      </main>
    </div>
  );
}
