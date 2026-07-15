
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { ScanPipeline } from '@/components/ScanPipeline';
import Image from 'next/image';

const LOGO_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9843037033-ce692.firebasestorage.app/o/Screenshot_20251002-162912.png?alt=media&token=e5c5b276-dca3-41df-9cb4-8a28bbd427e2";

export default function CheckDataPage() {
  const [petData, setPetData] = useState({ id: 'pet_123', name: 'ISAAC', breed: 'Mixed Breed' });

  useEffect(() => {
    const saved = localStorage.getItem('si_pet');
    if (saved) {
      const p = JSON.parse(saved);
      setPetData({ id: p.id, name: p.name.toUpperCase(), breed: p.breed });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#F4FBF8] text-[#142420] selection:bg-[#3E8C74]/20 evuro-gradient overflow-x-hidden pb-20">
      <header className="flex items-center justify-between px-10 py-5 border-b border-[#DCEDE5] sticky top-0 bg-white/90 backdrop-blur-md z-[100]">
        <div className="flex items-center gap-4">
          <Image src={LOGO_URL} alt="EVURO Logo" width={42} height={42} className="rounded-md border border-[#DCEDE5]" />
          <div className="flex flex-col">
            <span className="text-[11px] tracking-[3px] text-[#3E8C74] font-extrabold uppercase">EVURO · SCOOPERINSIGHT · V4</span>
            <span className="text-[13px] text-[#6C8079] tracking-[1px] mt-0.5">Wellness Index Management</span>
          </div>
        </div>
        <Link href="/" className="flex items-center gap-2 text-[#6C8079] text-sm no-underline border border-[#DCEDE5] px-4 py-2 rounded-full bg-white hover:border-[#3E8C74] hover:text-[#2E6B54] transition-all">
          <ArrowLeft size={16} /> Return to Dashboard
        </Link>
      </header>

      <main className="max-w-[1140px] mx-auto p-10">
        <ScanPipeline 
          petId={petData.id} 
          petName={petData.name}
          onInsightReady={(insight) => {
            console.log("Health insight generated:", insight);
          }}
        />
      </main>
    </div>
  );
}
