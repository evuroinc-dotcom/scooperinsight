'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ChevronRight, HelpCircle, ShieldCheck, Settings as SettingsIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from '@/lib/utils';
import Image from 'next/image';

const LOGO_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9843037033-ce692.firebasestorage.app/o/Screenshot_20251002-162912.png?alt=media&token=e5c5b276-dca3-41df-9cb4-8a28bbd427e2";

const BrandingBlock = ({ className }: { className?: string }) => (
  <div className={cn("flex flex-col items-center", className)}>
    <div className="relative w-16 h-16">
      <Image src={LOGO_URL} alt="ScooperLeash Logo" fill className="object-cover rounded-md" />
    </div>
    <div className="flex flex-col items-center relative h-[60px] justify-start">
      <span className="text-[10px] uppercase tracking-[0.2em] text-amber-400 font-bold mt-[12px] z-10">
        Daily Wellness Index
      </span>
      <span className="text-[8px] uppercase tracking-[0.3em] text-[#39FF14] font-mono absolute top-[40px] whitespace-nowrap">
        Design by Maximuseneca
      </span>
    </div>
  </div>
);

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-[#0d0f14] text-gray-200 font-body">
      <header className="p-6 border-b border-white/5 flex items-center justify-between bg-black/40 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-4">
           <Link href="/">
              <Button variant="ghost" size="icon" className="text-white/40 hover:text-white rounded-full">
                <ArrowLeft size={20} />
              </Button>
            </Link>
            <h1 className="text-xl font-bold font-playfair italic">System Settings</h1>
        </div>
        <BrandingBlock />
      </header>

      <main className="max-w-3xl mx-auto p-8 space-y-12 pb-32">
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
                The Omaxy and BaDu hardware architectures feature an IP67-rated sealed sample chamber, designed for durability in all climate conditions encountered during standard walk sessions. The internal thermistor ensures drift correction during temperature shifts.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="border-white/5">
              <AccordionTrigger className="hover:no-underline text-sm font-medium py-4 text-left">
                How do I share health data with my veterinarian?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-white/60 leading-relaxed pb-6">
                Under the "Wellness Journal" section, Guardian and Elite tier users can generate encrypted PDF reports or trigger a direct "Send to Vet" transmission via the system's secure mobile gateway.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>

        <BrandingBlock className="pt-20 opacity-30 grayscale" />
      </main>
    </div>
  );
}
