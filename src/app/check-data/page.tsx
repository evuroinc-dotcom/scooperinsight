
'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ScooperHydration from '@/components/app/ScooperHydration';
import { ArrowLeft, User, Activity, Zap, Maximize2, Minimize2, X, Search } from 'lucide-react';
import { useLayout } from '@/app/layout';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi
} from "@/components/ui/carousel";
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';

const HERO_FRONT_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9893300227-892de.firebasestorage.app/o/omaxy.JPG?alt=media&token=f9e52831-1ec1-4b47-85aa-1dc122a6e243";
const HERO_REAR_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9893300227-892de.firebasestorage.app/o/omaxyback.JPG?alt=media&token=c6747db2-4d7e-4578-93e2-8ce3a174af75";
const HERO_MARKETING_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9893300227-892de.firebasestorage.app/o/ChatGPT%20Image%20Feb%2019%2C%202026%2C%2001_11_55%20PM.png?alt=media&token=a39a94a8-376c-44e6-a8ef-bc13871b2990";
const HERO_LIFESTYLE_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9893300227-892de.firebasestorage.app/o/dog%20walker%20%2Bomaxy.png?alt=media&token=ee940650-6d6b-4fe6-94a3-c792c21134c0";

const GLOSSY_BTN_CLASS = "h-10 w-10 rounded-full bg-white/10 backdrop-blur-md border border-white/30 shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:bg-white/20 hover:border-white/50 transition-all flex items-center justify-center text-white cursor-pointer z-20";

export default function CheckDataPage() {
    const [bpm, setBpm] = useState(127);
    const [steps, setSteps] = useState(4832);
    const { mode, setMode } = useLayout();
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [api, setApi] = useState<CarouselApi>();

    useEffect(() => {
        const bpmInterval = setInterval(() => {
            setBpm(b => {
              const variance = Math.floor(Math.random() * 5) - 2;
              return Math.min(160, Math.max(60, b + variance));
            });
        }, 1200);

        const stepsInterval = setInterval(() => {
            setSteps(s => s + 1);
        }, 2500);

        return () => {
            clearInterval(bpmInterval);
            clearInterval(stepsInterval);
        };
    }, []);

    const stepsGoal = 8000;
    const stepsPercentage = (steps / stepsGoal) * 100;

    return (
        <div className={cn(
          "check-data-page-wrapper transition-all duration-500",
          mode === 'compact' ? "mx-auto" : "w-full"
        )}>
            <style jsx global>{`
              :root {
                  --bg: #04060d;
                  --aqua: #00e5ff;
                  --text: #f0f2f8;
                  --font-display: 'Exo 2', sans-serif;
                  --neon-green: #39FF14;
              }
              .check-data-page-wrapper {
                  background: var(--bg);
                  min-height: 100vh;
                  font-family: 'DM Sans', sans-serif;
                  overflow-x: hidden;
                  color: var(--text);
                  padding-bottom: 60px;
                  display: flex;
                  flex-direction: column;
              }

              .sci-nav {
                display: flex; align-items: center; justify-content: space-between;
                padding: 16px 20px; border-bottom: 1px solid rgba(255,255,255,0.05);
                background: rgba(4,6,13,0.8); backdrop-filter: blur(10px);
                position: sticky; top: 0; z-index: 100;
              }
              
              .sync-layout {
                padding: 20px;
                display: flex;
                flex-direction: column;
                gap: 20px;
              }

              .telemetry-column { display: flex; flex-direction: column; gap: 20px; }
              
              .telemetry-card {
                background: rgba(30,35,60,0.2); border: 1px solid rgba(255,255,255,0.08);
                border-radius: 20px; padding: 20px;
              }
              .tc-header { display: flex; align-items: center; gap: 10px; margin-bottom: 16px; }
              .tc-icon { width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: rgba(0,229,255,0.1); color: var(--aqua); }
              .tc-title { font-family: 'Space Mono', monospace; font-size: 9px; letter-spacing: 2px; text-transform: uppercase; color: rgba(255,255,255,0.4); }

              .walker-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
              .ws-item { display: flex; flex-direction: column; gap: 2px; }
              .ws-label { font-size: 9px; color: rgba(255,255,255,0.3); text-transform: uppercase; letter-spacing: 1px; }
              .ws-val { font-family: 'Exo 2', sans-serif; font-size: 24px; font-weight: 700; color: #ff6b6b; }
              .ws-unit { font-size: 9px; color: rgba(255,120,120,0.5); font-family: 'Space Mono', monospace; }

              .steps-viz { margin-top: 16px; }
              .steps-bar { height: 4px; background: rgba(255,255,255,0.05); border-radius: 10px; overflow: hidden; position: relative; }
              .steps-fill { height: 100%; background: linear-gradient(90deg, #ff6b6b, #ff9f43); transition: width 1s ease; }
              .steps-labels { display: flex; justify-content: space-between; font-size: 8px; color: rgba(255,255,255,0.2); margin-top: 4px; font-family: 'Space Mono', monospace; }
            `}</style>

            <nav className="sci-nav">
              <div className="flex flex-col items-center">
                <div className="font-playfair text-xl text-white font-bold tracking-tight">Scooper<span className="text-amber-400 font-normal italic">Insight</span></div>
                <div className="flex flex-col items-center relative h-[60px] justify-start">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-amber-400 font-bold mt-[12px] z-10">Daily Wellness Index</span>
                  <span className="text-[8px] uppercase tracking-[0.3em] text-[#39FF14] font-mono absolute top-[40px] whitespace-nowrap">
                    Design by Maximuseneca
                  </span>
                </div>
              </div>
              <Link href="/" className="text-white/40 hover:text-white transition-colors">
                <ArrowLeft size={18} />
              </Link>
            </nav>

            <div className="bg-black/40 border-b border-white/10 overflow-hidden relative group">
              <Carousel className="w-full" opts={{ loop: true }} setApi={setApi}>
                <CarouselContent className="-ml-4 p-4">
                  <CarouselItem className="pl-4 basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4 cursor-pointer" onClick={() => api?.scrollNext()}>
                    <div className="flex flex-col items-center">
                      <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black">
                        <Image 
                          src={HERO_FRONT_URL} 
                          alt="Omaxy Front View" 
                          fill 
                          className="object-cover scale-125 group-hover:scale-150 transition-transform duration-700 pointer-events-none" 
                          priority 
                        />
                        <button 
                          onClick={(e) => { e.stopPropagation(); setSelectedImage(HERO_FRONT_URL); }}
                          className="absolute bottom-4 right-4 bg-white/10 backdrop-blur-md p-3 rounded-full border border-white/20 text-white hover:bg-white/30 transition-all"
                        >
                          <Search size={18} />
                        </button>
                      </div>
                      <span className="mt-2 text-[8px] uppercase tracking-widest text-white/40 font-mono">Omaxy Primary (Enlarged)</span>
                    </div>
                  </CarouselItem>
                  <CarouselItem className="pl-4 basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4 cursor-pointer" onClick={() => api?.scrollNext()}>
                    <div className="flex flex-col items-center">
                      <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black">
                        <Image 
                          src={HERO_REAR_URL} 
                          alt="Omaxy Rear View" 
                          fill 
                          className="object-cover scale-110 group-hover:scale-125 transition-transform duration-700 pointer-events-none" 
                        />
                        <button 
                          onClick={(e) => { e.stopPropagation(); setSelectedImage(HERO_REAR_URL); }}
                          className="absolute bottom-4 right-4 bg-white/10 backdrop-blur-md p-3 rounded-full border border-white/20 text-white hover:bg-white/30 transition-all"
                        >
                          <Search size={18} />
                        </button>
                      </div>
                      <span className="mt-2 text-[8px] uppercase tracking-widest text-white/40 font-mono">Omaxy Secondary View</span>
                    </div>
                  </CarouselItem>
                  <CarouselItem className="pl-4 basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4 cursor-pointer" onClick={() => api?.scrollNext()}>
                    <div className="flex flex-col items-center">
                      <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black">
                        <Image 
                          src={HERO_MARKETING_URL} 
                          alt="Omaxy Ultra View" 
                          fill 
                          className="object-cover scale-110 group-hover:scale-125 transition-transform duration-700 pointer-events-none" 
                        />
                        <button 
                          onClick={(e) => { e.stopPropagation(); setSelectedImage(HERO_MARKETING_URL); }}
                          className="absolute bottom-4 right-4 bg-white/10 backdrop-blur-md p-3 rounded-full border border-white/20 text-white hover:bg-white/30 transition-all"
                        >
                          <Search size={18} />
                        </button>
                      </div>
                      <span className="mt-2 text-[8px] uppercase tracking-widest text-white/40 font-mono">Omaxy Ultra Chassis</span>
                    </div>
                  </CarouselItem>
                  <CarouselItem className="pl-4 basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4 cursor-pointer" onClick={() => api?.scrollNext()}>
                    <div className="flex flex-col items-center">
                      <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black">
                        <Image 
                          src={HERO_LIFESTYLE_URL} 
                          alt="Dog Walker Lifestyle" 
                          fill 
                          className="object-cover scale-110 group-hover:scale-125 transition-transform duration-700 pointer-events-none" 
                        />
                        <button 
                          onClick={(e) => { e.stopPropagation(); setSelectedImage(HERO_LIFESTYLE_URL); }}
                          className="absolute bottom-4 right-4 bg-white/10 backdrop-blur-md p-3 rounded-full border border-white/20 text-white hover:bg-white/30 transition-all"
                        >
                          <Search size={18} />
                        </button>
                      </div>
                      <span className="mt-2 text-[8px] uppercase tracking-widest text-white/40 font-mono">Lifestyle Verification</span>
                    </div>
                  </CarouselItem>
                </CarouselContent>
                
                <div className="flex">
                  <CarouselPrevious className={cn(GLOSSY_BTN_CLASS, "left-8")} />
                  <CarouselNext className={cn(GLOSSY_BTN_CLASS, "right-8")} />
                </div>
              </Carousel>

              <Button 
                variant="ghost" 
                size="icon" 
                onClick={(e) => {
                  e.stopPropagation();
                  setMode(mode === 'compact' ? 'full' : 'compact');
                }}
                className="absolute top-6 right-20 z-20 rounded-full bg-black/40 backdrop-blur-md text-white border border-white/10 hover:bg-black/60 h-10 w-10 flex items-center justify-center"
              >
                {mode === 'compact' ? <Maximize2 size={16} /> : <Minimize2 size={16} />}
              </Button>
            </div>

            <main className={cn(
              "sync-layout",
              mode === 'full' && "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto items-start"
            )}>
                <div className="telemetry-column">
                    <div className="telemetry-card">
                        <div className="tc-header">
                            <div className="tc-icon"><User size={14} /></div>
                            <h3 className="tc-title">Walker Telemetry</h3>
                        </div>
                        <div className="walker-stats">
                            <div className="ws-item">
                                <span className="ws-label">Heart Rate</span>
                                <div className="flex items-baseline gap-1">
                                    <span className="ws-val">{bpm}</span>
                                    <span className="ws-unit">BPM</span>
                                </div>
                            </div>
                            <div className="ws-item">
                                <span className="ws-label">Distance</span>
                                <div className="flex items-baseline gap-1">
                                    <span className="ws-val" style={{color:'#00e5ff'}}>2.4</span>
                                    <span className="ws-unit" style={{color:'#00e5ff'}}>KM</span>
                                </div>
                            </div>
                        </div>
                        <div className="steps-viz">
                            <div className="flex justify-between items-baseline mb-2">
                                <span className="ws-label">Daily Steps</span>
                                <span className="ws-val text-sm" style={{color:'#ff9f43', fontSize: 16}}>{new Intl.NumberFormat().format(steps)}</span>
                            </div>
                            <div className="steps-bar">
                                <div className="steps-fill" style={{ width: `${stepsPercentage}%` }}></div>
                            </div>
                            <div className="steps-labels">
                                <span>0</span>
                                <span>GOAL: 8K</span>
                            </div>
                        </div>
                    </div>

                    <div className="telemetry-card">
                        <div className="tc-header">
                            <div className="tc-icon" style={{background:'rgba(168,85,247,0.1)', color:'#a855f7'}}><Zap size={14} /></div>
                            <h3 className="tc-title">System Status</h3>
                        </div>
                        <div className="space-y-3">
                            <div className="flex justify-between items-center py-2 border-b border-white/5">
                                <span className="text-[10px] text-white/60">BLE Signal</span>
                                <span className="text-[10px] font-mono text-green-400">-42 dBm</span>
                            </div>
                            <div className="flex justify-between items-center py-2 border-b border-white/5">
                                <span className="text-[10px] text-white/60">NIR Calibration</span>
                                <span className="text-[10px] font-mono text-cyan-400">NOMINAL</span>
                            </div>
                            <div className="flex justify-between items-center py-2">
                                <span className="text-[10px] text-white/60">Latency</span>
                                <span className="text-[10px] font-mono text-white/40">12ms</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={cn(
                  "pet-module flex justify-center",
                  mode === 'full' && "lg:col-span-2"
                )}>
                    <ScooperHydration />
                </div>
            </main>
            
            <footer className="text-center text-muted-foreground text-sm p-8 border-t bg-slate-50/50 mt-auto">
              <div className="max-w-6xl mx-auto flex flex-col items-center gap-6">
                <div className="flex flex-col items-center">
                  <div className="font-playfair text-xl text-slate-900 font-bold tracking-tight">Scooper<span className="text-amber-500 font-normal italic">Insight</span></div>
                  <div className="flex flex-col items-center relative h-[60px] justify-start">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-amber-500 font-bold mt-[12px] z-10">Daily Wellness Index</span>
                    <span className="text-[8px] uppercase tracking-[0.3em] text-[#39FF14] font-mono absolute top-[40px] whitespace-nowrap">Design by Maximuseneca</span>
                  </div>
                </div>
                
                <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mt-4">
                  Powered by EVURO (c) 2026
                </div>
              </div>
            </footer>

            <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
              <DialogContent className="max-w-4xl w-[95vw] h-[90vh] bg-[#0d0f14] border-white/10 p-0 flex flex-col items-center overflow-hidden gap-0">
                <DialogTitle className="sr-only">Hardware Visual Inspection</DialogTitle>
                <div className="p-6 w-full flex justify-between items-center bg-black/40 backdrop-blur-md z-10">
                  <div className="flex flex-col items-center">
                    <div className="font-playfair text-xl text-white font-bold tracking-tight">Scooper<span className="text-amber-400 font-normal italic">Insight</span></div>
                    <div className="flex flex-col items-center relative h-[40px] justify-start">
                      <span className="text-[8px] uppercase tracking-[0.2em] text-amber-400 font-bold mt-[8px]">Daily Wellness Index</span>
                      <span className="text-[7px] uppercase tracking-[0.3em] text-[#39FF14] font-mono absolute top-[28px] whitespace-nowrap">
                        Design by Maximuseneca
                      </span>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => setSelectedImage(null)} className="text-white/40 hover:text-white">
                    <X size={24} />
                  </Button>
                </div>
                <div className="flex-grow relative w-full p-4">
                  {selectedImage && (
                    <Image 
                      src={selectedImage} 
                      alt="Full hardware visual" 
                      fill 
                      className="object-contain pointer-events-none" 
                    />
                  )}
                </div>
              </DialogContent>
            </Dialog>
        </div>
    );
}

