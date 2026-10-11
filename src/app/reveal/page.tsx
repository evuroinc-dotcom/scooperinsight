'use client';

import React from 'react';
import { Bug, Flame, Droplets, Dna, Utensils, Heart, ShieldCheck, Microscope, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { BrandingBlock } from '@/components/app/BrandingBlock';

export default function RevealPage() {
  return (
    <div className="min-h-screen bg-[#f7f3ec] text-[#1a1a14] selection:bg-[#007d72]/20 font-serif pb-32">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Mono:wght@300;400;500&family=Syne:wght@400;700;800&display=swap');
        
        .font-cormorant { font-family: 'Cormorant Garamond', Georgia, serif; }
        .font-dm-mono { font-family: 'DM Mono', monospace; }
        .font-syne { font-family: 'Syne', sans-serif; }

        .hero-gradient {
          background: radial-gradient(ellipse at 50% 0%, rgba(0,180,160,0.12) 0%, transparent 65%);
        }
      `}</style>

      {/* HERO SECTION */}
      <section className="bg-[#1a1a14] text-[#f7f3ec] pt-24 pb-20 px-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 hero-gradient pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10 space-y-6">
          <div className="flex items-center justify-center gap-4 text-[#00b4a0] text-[10px] font-dm-mono uppercase tracking-[0.25em]">
            <div className="w-8 h-px bg-[#00b4a0] opacity-50" />
            ScooperInsight™ · by EVURO
            <div className="w-8 h-px bg-[#00b4a0] opacity-50" />
          </div>
          <h1 className="font-syne text-4xl md:text-6xl font-extrabold leading-[1.05] tracking-tight">
            What the walk reveals.<br />
            What <em className="italic text-[#00b4a0] not-italic">naked eyes</em> never could.
          </h1>
          <p className="font-cormorant text-xl md:text-2xl text-[#f7f3ec]/60 max-w-2xl mx-auto italic font-light">
            Every scoop is a window into your dog's internal biology. ScooperInsight reads what's invisible — and sends you what matters.
          </p>
          <div className="pt-6">
            <Link 
              href="/check-data" 
              className="inline-flex items-center gap-3 bg-[#00b4a0] text-[#1a1a14] font-dm-mono text-[11px] font-bold uppercase tracking-widest px-8 py-4 rounded-sm hover:bg-[#00c9b2] transition-colors"
            >
              Open Technical Gateway <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 1: THE INVISIBLE THREAT */}
      <section className="max-w-[820px] mx-auto px-8 py-20 border-b border-[#1a1a14]/10">
        <div className="flex items-center gap-4 text-[#007d72] text-[10px] font-dm-mono uppercase tracking-[0.3em] mb-6">
          01 — What You Can't See
          <div className="h-px flex-1 bg-[#007d72] opacity-20" />
        </div>
        <h2 className="font-syne text-3xl md:text-4xl font-bold leading-tight mb-8">
          The lifecycle happening<br />inside every scoop.
        </h2>
        <div className="space-y-6 font-cormorant text-lg text-[#5a5448] leading-relaxed">
          <p>
            Your dog looks healthy. The walk went fine. But inside a single gram of fecal matter, a parasitic lifecycle may already be in motion — invisible to you, undetectable without technology.
          </p>
          <p>
            This is the reality veterinary science has documented for decades. <strong className="text-[#1a1a14]">ScooperInsight is the first consumer device to intercept this cycle at the moment it's most detectable: the scoop.</strong>
          </p>
        </div>

        <div className="mt-12 bg-white border border-[#1a1a14]/10 rounded-2xl overflow-hidden shadow-2xl">
          <div className="bg-[#1a1a14] px-6 py-4 flex justify-between items-center">
            <span className="text-[10px] font-dm-mono uppercase tracking-widest text-[#00b4a0]">Intestinal Parasite Lifecycle</span>
            <span className="text-[9px] font-dm-mono uppercase border border-rose-500 text-rose-500 px-3 py-1 rounded-full">⚠ Invisible to naked eye</span>
          </div>
          <div className="p-6 md:p-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { s: '01', t: 'Eggs shed through feces', b: 'An infected dog sheds millions of eggs. No odor. No visible sign. Normal consistency possible.', f: 'Invisible to owner', c: 'border-rose-500 bg-rose-500/5' },
                { s: '02', t: 'Eggs incubate in environment', b: 'Eggs survive weeks in soil. Roundworm eggs are transmissible to humans and other pets.', f: 'Environmental risk', c: 'border-amber-500 bg-amber-500/5' },
                { s: '03', t: 'Dog re-ingests larvated eggs', b: 'During the next walk or grass contact, your dog ingests eggs already in the environment — restarting the cycle silently.', f: 'No behavioral sign', c: 'border-amber-500 bg-amber-500/5' },
                { s: '04', t: 'NIR scan detects metabolite', b: "Worms colonize for 2-4 weeks. ScooperInsight's 18-band NIR scan detects aberrant patterns here.", f: 'Intercept window', c: 'border-[#007d72] bg-[#007d72]/5' },
              ].map((step, i) => (
                <div key={i} className={cn("p-5 rounded-xl border-l-4", step.c)}>
                  <span className="text-[9px] font-dm-mono uppercase text-[#5a5448] mb-2 block">{step.s} · {step.f}</span>
                  <h4 className="font-syne text-sm font-bold mb-2">{step.t}</h4>
                  <p className="text-xs text-[#5a5448] leading-relaxed">{step.b}</p>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-br from-[#0d1f1e] to-[#0f2922] rounded-xl p-6 flex items-center gap-6">
              <div className="w-12 h-12 rounded-full bg-[#00b4a0]/20 border border-[#00b4a0] flex items-center justify-center text-[#00b4a0]">
                <Microscope size={24} />
              </div>
              <div className="space-y-1">
                <span className="text-[9px] font-dm-mono uppercase text-[#00b4a0] tracking-widest">NIR Intercept · Technical Layer</span>
                <p className="text-xs text-white/70 leading-relaxed">
                  The ScooperLeash hardware scans 18 near-infrared spectral bands per sample, flagging <strong className="text-white">pathogen metabolite signatures</strong> associated with helminth colonization early.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: WHAT EYES MISS */}
      <section className="max-w-[820px] mx-auto px-8 py-20 border-b border-[#1a1a14]/10">
        <div className="flex items-center gap-4 text-[#007d72] text-[10px] font-dm-mono uppercase tracking-[0.3em] mb-6">
          02 — The Invisible Layer
          <div className="h-px flex-1 bg-[#007d72] opacity-20" />
        </div>
        <h2 className="font-syne text-3xl md:text-4xl font-bold leading-tight mb-8">
          Six things every scoop<br />contains that eyes miss.
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
          {[
            { i: Bug, t: 'Parasite metabolite signatures', b: 'Helminth byproducts detectable via NIR absorption before clinical symptoms appear.', tag: 'Invisible · High Risk', c: 'border-rose-500' },
            { i: Flame, t: 'Gut inflammation markers', b: 'Fecal calprotectin proxy signals mucosal inflammation — a leading indicator of chronic food sensitivity.', tag: 'Silent · Progressive', c: 'border-amber-500' },
            { i: Droplets, t: 'Hydration at cellular level', b: 'Surface stool consistency is not a hydration indicator. NIR reveal true moisture status.', tag: 'Daily Signal', c: 'border-[#007d72]' },
            { i: Microscope, t: 'Microbiome diversity shift', b: 'A declining Firmicutes ratio precedes digestive breakdown. NIR metabolite proxy catches it early.', tag: 'Breed-Matched', c: 'border-[#1a1a14]' },
            { i: Utensils, t: 'Unabsorbed nutrition', b: 'Protein and fat passing through undigested means your dog isn\'t absorbing what you pay for.', tag: '$29 Clinical Tier', c: 'border-amber-500' },
            { i: Heart, t: 'Early systemic stress signals', b: 'Cortisol metabolite proxy and oxidative stress index — detectable months before clinical presentation.', tag: 'Early Warning', c: 'border-rose-500' },
          ].map((item, i) => (
            <div key={i} className={cn("bg-white border-t-[3px] border-x border-b border-[#1a1a14]/10 p-6 rounded-b-xl", item.c)}>
              <item.i className="text-[#1a1a14] mb-3" size={24} />
              <h4 className="font-syne text-sm font-bold mb-2 uppercase tracking-tight">{item.t}</h4>
              <p className="text-xs text-[#5a5448] leading-relaxed mb-4">{item.b}</p>
              <span className="text-[9px] font-dm-mono uppercase tracking-widest opacity-60">{item.tag}</span>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: THE PROTOCOL */}
      <section className="max-w-[820px] mx-auto px-8 py-20">
        <div className="flex items-center gap-4 text-[#007d72] text-[10px] font-dm-mono uppercase tracking-[0.3em] mb-6">
          03 — How the Scan Works
          <div className="h-px flex-1 bg-[#007d72] opacity-20" />
        </div>
        
        <div className="space-y-12">
          {[
            { n: '1', t: 'Scoop Normally', b: 'The integrated collection chamber in ScooperLeash hardware captures the sample context automatically during the scoop event.' },
            { n: '2', t: 'NIR Activation', b: 'Trigger a 128-band Near-Infrared scan through the biodegradable liner. Sensors deconvolve spectral light into molecular data.' },
            { n: '3', t: 'Secure BLE Relay', b: 'The spectral matrix is encrypted and relayed to the Evuro Technical Gateway via high-bandwidth Web Bluetooth.' },
            { n: '4', t: 'AI Synthesis', b: 'Gemini 2.5 Flash correlates your pet\'s breed baseline with the scan markers to generate the Daily Wellness Report.' },
          ].map((step, i) => (
            <div key={i} className="flex gap-8 group">
              <div className="w-12 h-12 rounded-full border-2 border-[#1a1a14]/10 flex items-center justify-center font-syne font-black text-xl group-hover:bg-[#007d72] group-hover:text-white group-hover:border-[#007d72] transition-all">
                {step.n}
              </div>
              <div className="space-y-2">
                <h4 className="font-syne text-xl font-bold">{step.t}</h4>
                <p className="font-cormorant text-lg text-[#5a5448] leading-relaxed max-w-lg">{step.b}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-[#1a1a14] rounded-[32px] p-10 md:p-16 text-center space-y-6">
           <BrandingBlock logoSize={18} textColor="text-burgundy" />
           <h3 className="font-syne text-3xl font-extrabold text-[#f7f3ec]">
             Start your pet's wellness journey.
           </h3>
           <p className="text-[#f7f3ec]/50 italic font-cormorant text-lg">
             Professional health intelligence for every walk.
           </p>
           <div className="pt-6">
             <Link 
                href="/check-data" 
                className="bg-[#00b4a0] text-[#1a1a14] font-dm-mono text-[11px] font-bold uppercase tracking-widest px-10 py-5 rounded-sm hover:bg-[#00c9b2] transition-transform active:scale-95 inline-block"
             >
                Initiate First Protocol
             </Link>
           </div>
        </div>
      </section>

      <footer className="text-center pt-20">
         <div className="text-[10px] font-dm-mono uppercase tracking-[0.4em] text-[#5a5448]/40">
           © 2026 EVURO INC · scooperleash.com · Protocol V4.2
         </div>
      </footer>
    </div>
  );
}
