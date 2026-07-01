'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, HelpCircle, ShieldCheck, Settings as SettingsIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BrandingBlock } from '@/components/app/BrandingBlock';

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-[#0d0f14] text-gray-200 font-body pb-32">
      <main className="max-w-3xl mx-auto p-8 space-y-12">
        
        <div className="flex items-center justify-between mb-12">
          <Link href="/" className="text-white/40 hover:text-white transition-colors flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
            <ArrowLeft size={14} /> Back
          </Link>
          <div className="text-right">
             <h1 className="text-xl font-bold text-white font-playfair italic">System Settings</h1>
             <p className="text-[8px] uppercase tracking-[0.2em] text-amber-400 font-bold">Control Layer</p>
          </div>
        </div>

        <section className="space-y-6">
          <div className="flex items-center gap-2 border-b border-white/10 pb-2">
            <SettingsIcon size={18} className="text-amber-400" />
            <h2 className="text-sm font-bold uppercase tracking-widest text-white/60">Preference Profile</h2>
          </div>
          <div className="grid gap-4">
             <div className="p-4 bg-white/5 border border-white/5 rounded-xl flex justify-between items-center">
                <div>
                   <div className="text-sm font-bold">Cloud Synchronization</div>
                   <div className="text-[10px] text-white/40 uppercase font-mono mt-1">Status: Active · Protocol V4</div>
                </div>
                <div className="w-10 h-5 bg-amber-500 rounded-full flex items-center justify-end px-1">
                   <div className="w-3 h-3 bg-white rounded-full" />
                </div>
             </div>
             <div className="p-4 bg-white/5 border border-white/5 rounded-xl flex justify-between items-center opacity-50">
                <div>
                   <div className="text-sm font-bold">Real-time Vet Alert</div>
                   <div className="text-[10px] text-white/40 uppercase font-mono mt-1">Requires Elite Tier Activation</div>
                </div>
                <div className="w-10 h-5 bg-white/10 rounded-full flex items-center justify-start px-1">
                   <div className="w-3 h-3 bg-white/20 rounded-full" />
                </div>
             </div>
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex items-center gap-2 border-b border-white/10 pb-2">
            <HelpCircle size={18} className="text-cyan-400" />
            <h2 className="text-sm font-bold uppercase tracking-widest text-white/60">Help & Intelligence FAQ</h2>
          </div>
          
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-white/5">
              <AccordionTrigger className="hover:no-underline text-sm font-medium py-4 text-left">
                How does the science work?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-white/60 leading-relaxed pb-6">
                Our technology utilizes 18-band Near-Infrared (NIR) spectrophotometry to analyze the molecular composition of the sample. This non-invasive biometric scan captures moisture, protein, and metabolic markers in real-time.
                <div className="mt-6 p-4 border border-cyan-500/20 bg-cyan-500/5 rounded-xl text-left">
                   <p className="text-xs text-cyan-400 font-mono mb-4 uppercase tracking-widest">Protocol Documentation Gateway</p>
                   <Button asChild variant="outline" className="w-full sm:w-auto rounded-full border-cyan-500/30 bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 hover:text-cyan-300">
                    <Link href="/science" className="flex items-center gap-2">
                      <ShieldCheck size={14} />
                      Enter Scientific Foundation Layer
                    </Link>
                  </Button>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="border-white/5">
              <AccordionTrigger className="hover:no-underline text-sm font-medium py-4 text-left">
                Is the hardware architecture waterproof?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-white/60 leading-relaxed pb-6">
                The Omaxy and BaDu hardware architectures feature an IP67-rated sealed sample chamber, designed for durability in all climate conditions encountered during standard walk sessions.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>

        <footer className="mt-20 pt-12 border-t border-white/5 flex flex-col items-center gap-8 opacity-20 grayscale hover:opacity-60 transition-opacity duration-700">
          <BrandingBlock logoSize={10} hideSignature />
          <div className="text-[9px] uppercase tracking-[0.3em] text-slate-400 font-bold">
            © 2026 EVURO INC · SYSTEM_LAYER_SETTINGS
          </div>
        </footer>
      </main>
    </div>
  );
}
