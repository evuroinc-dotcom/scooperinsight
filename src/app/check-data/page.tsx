'use client';

import React, { useState, useEffect } from 'react';
import { ScanPipeline } from '@/components/ScanPipeline';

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
