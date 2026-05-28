'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, X, Play, Info, Search, ChevronLeft, ChevronRight, Grid } from 'lucide-react';
import { useLayout } from '@/app/layout';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi
} from "@/components/ui/carousel";

const VIDEO_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9893300227-892de.firebasestorage.app/o/grok-video-4f13e65f-4234-4259-b8f2-8efa1ad8d73f.mp4?alt=media&token=da3c6fcc-abb2-41d0-8624-1c49f8470dd9";
const YOUTUBE_SHORT_ID = "pjLxG9KawF0";

const OMAXY_BACK_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9893300227-892de.firebasestorage.app/o/omaxyback.JPG?alt=media&token=c6747db2-4d7e-4578-93e2-8ce3a174af75";
const BADU_55_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9893300227-892de.firebasestorage.app/o/badu55.png?alt=media&token=d0c9439e-2756-4fea-9ecb-2238e4966a0d";
const OVURE_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9893300227-892de.firebasestorage.app/o/msgllc%20leash.jpg?alt=media&token=c6c6938c-ddca-461c-a6a1-7e62524a8af1";
const RWAL_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9893300227-892de.firebasestorage.app/o/rwal%20mkt.jpg?alt=media&token=d23412c4-4169-4ff7-b817-5da734b26fc9";
const V7_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9893300227-892de.firebasestorage.app/o/V7.jpg?alt=media&token=8bde96eb-7cfb-4c81-a83b-f0fdbc1b9f63";
const MARKETING_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9893300227-892de.firebasestorage.app/o/ChatGPT%20Image%20Feb%2019%2C%202026%2C%2001_11_55%20PM.png?alt=media&token=a39a94a8-376c-44e6-a8ef-bc13871b2990";
const LIFESTYLE_WALKER_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9893300227-892de.firebasestorage.app/o/dog%20walker%20%2Bomaxy.png?alt=media&token=ee940650-6d6b-4fe6-94a3-c792c21134c0";
const OMAXY_POST_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9893300227-892de.firebasestorage.app/o/o_maxy%20post%20.jpg?alt=media&token=49c619ef-6b8d-4dc6-ad5e-b3baee99322f";
const ARCTIC_PRO_URL = "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxyb3BlJTIwbGVhc2h8ZW58MHx8fHwxNzYzODkzNjA5fDA&ixlib=rb-4.1.0&q=80&w=1080";

const GLOSSY_BTN_CLASS = "h-10 w-10 rounded-full bg-white/10 backdrop-blur-md border border-white/30 shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:bg-white/20 hover:border-white/50 transition-all flex items-center justify-center text-white cursor-pointer z-[120] pointer-events-auto";

const BrandingBlock = ({ className }: { className?: string }) => (
  <div className={cn("flex flex-col items-center", className)}>
    <div className="font-playfair text-xl text-white font-bold tracking-tight leading-none">
      Scooper<span className="text-amber-400 font-normal italic">Insight</span>
    </div>
    <div className="flex flex-col items-center relative h-[60px] w-full">
      <span className="text-[10px] uppercase tracking-[0.2em] text-amber-400 font-bold absolute top-[12px] whitespace-nowrap">
        Daily Wellness Index
      </span>
      <span className="text-[8px] uppercase tracking-[0.3em] text-[#39FF14] font-mono absolute top-[52px] whitespace-nowrap">
        Design by Maximuseneca
      </span>
    </div>
  </div>
);

export default function GalleryPage() {
  const { mode } = useLayout();
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [modalApi, setModalApi] = useState<CarouselApi>();

  const thumbnails = [
    { id: 'leash-primary', url: PlaceHolderImages[0].imageUrl, hint: PlaceHolderImages[0].imageHint, title: 'Omaxy Primary' },
    { id: 'leash-back', url: OMAXY_BACK_URL, hint: 'smart leash', title: 'Omaxy Rear' },
    { id: 'badu-55', url: BADU_55_URL, hint: 'badu leash', title: 'BaDu-55' },
    { id: 'ovure', url: OVURE_URL, hint: 'ovure leash', title: 'Ovure' },
    { id: 'rwal', url: RWAL_URL, hint: 'rwal leash', title: 'Rwal' },
    { id: 'v7', url: V7_URL, hint: 'v7 leash', title: 'V7' },
    { id: 'marketing', url: MARKETING_URL, hint: 'omaxy vision', title: 'Omaxy Ultra' },
    { id: 'lifestyle-walker', url: LIFESTYLE_WALKER_URL, hint: 'dog walker', title: 'Omaxy Lifestyle' },
    { id: 'omaxy-post', url: OMAXY_POST_URL, hint: 'omaxy post', title: 'Omaxy Social' },
    { id: 'arctic-pro', url: ARCTIC_PRO_URL, hint: 'climbing rope', title: 'Arctic Pro' }
  ];

  return (
    <div className="min-h-screen bg-[#0d0f14] flex flex-col transition-all duration-500 w-full overflow-y-auto">
      <header className="p-6 border-b border-white/5 flex items-center justify-between bg-black/40 backdrop-blur-md sticky top-0 z-50">
        <BrandingBlock />
        <Link href="/">
          <Button variant="ghost" size="icon" className="text-white/40 hover:text-white h-12 w-12 rounded-full hover:bg-white/10">
            <ArrowLeft size={24} />
          </Button>
        </Link>
      </header>

      <main className="flex-grow p-4 sm:p-8 flex flex-col items-center gap-12 max-w-7xl mx-auto w-full">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-2 font-playfair italic">Motion & Perception</h1>
          <p className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-mono">NIR Spectrum Visual Documentation</p>
        </div>

        <div className="w-full flex flex-col gap-4">
           <div className="flex items-center gap-2 mb-2">
              <Play size={12} className="text-amber-400" />
              <span className="text-[10px] uppercase tracking-[0.4em] text-white/40 font-mono">Protocol_Motion_Ref: EVURO_01</span>
           </div>
           <div className="relative w-full overflow-hidden rounded-3xl border border-white/10 shadow-2xl bg-black aspect-[9/16] mx-auto max-w-[400px]">
              <iframe 
                src={`https://www.youtube.com/embed/${YOUTUBE_SHORT_ID}?autoplay=1&mute=1&loop=1&playlist=${YOUTUBE_SHORT_ID}`}
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
           </div>
        </div>

        <div className="w-full flex flex-col gap-4 mt-8">
           <div className="flex items-center gap-2 mb-2">
              <Info size={12} className="text-cyan-400" />
              <span className="text-[10px] uppercase tracking-[0.4em] text-white/40 font-mono">Auxiliary_Spectral_Feed</span>
           </div>
           <div className="relative w-full overflow-hidden rounded-3xl border border-white/10 shadow-2xl bg-black aspect-video max-w-4xl mx-auto">
              <video 
                src={VIDEO_URL} 
                className="w-full h-full object-cover" 
                controls 
                autoPlay 
                muted 
                loop 
                playsInline
              />
           </div>
        </div>

        <div className="w-full mb-20">
          <div className="flex items-center justify-between mb-6 px-2">
            <span className="text-[10px] uppercase tracking-[0.4em] text-amber-400/60 font-mono">Archive Spec_Packets</span>
            <span className="text-[9px] text-white/20 font-mono">{thumbnails.length} ITEMS DETECTED</span>
          </div>
          
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {thumbnails.map((thumb, idx) => (
              <div 
                key={thumb.id} 
                className="group relative aspect-[1.58/1] rounded-xl overflow-hidden border border-white/5 bg-black/40 cursor-pointer transition-all hover:border-amber-400/50"
                onClick={() => setSelectedImageIndex(idx)}
              >
                <Image 
                  src={thumb.url} 
                  alt={thumb.title} 
                  fill 
                  className={cn(
                    "object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 pointer-events-none",
                    idx === 0 && "scale-[1.85] group-hover:scale-[2.15]"
                  )}
                  data-ai-hint={thumb.hint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-3 left-3 right-3 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-[8px] uppercase tracking-widest text-amber-400 font-bold block mb-1">{thumb.title}</span>
                  <div className="h-[1px] w-full bg-amber-400/30 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className="text-center text-muted-foreground text-sm p-12 border-t border-white/5 bg-black/40 mt-auto">
        <div className="max-w-6xl mx-auto flex flex-col items-center gap-6">
          <BrandingBlock />
          <div className="text-[11px] font-bold uppercase tracking-widest text-white/20 mt-4">
            Powered by EVURO (c) 2026
          </div>
        </div>
      </footer>

      <Dialog open={selectedImageIndex !== null} onOpenChange={() => setSelectedImageIndex(null)}>
        <DialogContent className="max-w-4xl w-[95vw] h-[95vh] bg-[#0d0f14]/98 border-white/10 p-0 flex flex-col items-center overflow-y-auto gap-0 shadow-2xl backdrop-blur-xl scrollbar-hide">
          <DialogTitle className="sr-only">Hardware Visual Inspection</DialogTitle>
          
          <div className="sticky top-0 p-6 w-full flex justify-between items-center bg-black/60 backdrop-blur-xl z-[150] border-b border-white/5">
            <BrandingBlock />
            <Button variant="ghost" size="icon" onClick={() => setSelectedImageIndex(null)} className="text-white/40 hover:text-white h-12 w-12 rounded-full hover:bg-white/10">
              <X size={28} />
            </Button>
          </div>

          <div className="w-full flex flex-col items-center pb-32">
            <div className="relative w-full aspect-[1.58/1] md:aspect-[1.58/1] flex items-center justify-center p-4">
              <Carousel 
                className="w-full h-full" 
                opts={{ loop: true, startIndex: selectedImageIndex ?? 0 }} 
                setApi={setModalApi}
              >
                <CarouselContent className="h-full items-center">
                  {thumbnails.map((thumb, idx) => (
                    <CarouselItem key={idx} className="h-full flex items-center justify-center">
                      <div className="relative w-full h-full max-h-[70vh] aspect-[1.58/1] cursor-pointer" onClick={() => modalApi?.scrollNext()}>
                        <Image 
                          src={thumb.url} 
                          alt={thumb.title} 
                          fill 
                          className="object-contain pointer-events-none" 
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                
                <div className="absolute inset-y-0 left-8 flex items-center z-[130] pointer-events-none">
                  <CarouselPrevious className={cn(GLOSSY_BTN_CLASS, "static translate-y-0 hover:scale-110 active:scale-95")} />
                </div>
                <div className="absolute inset-y-0 right-8 flex items-center z-[130] pointer-events-none">
                  <CarouselNext className={cn(GLOSSY_BTN_CLASS, "static translate-y-0 hover:scale-110 active:scale-95")} />
                </div>
              </Carousel>
            </div>

            <div className="mt-8 flex gap-4 overflow-x-auto p-4 scrollbar-hide max-w-full justify-center">
              {thumbnails.map((thumb, idx) => (
                <button 
                  key={idx}
                  onClick={() => modalApi?.scrollTo(idx)}
                  className={cn(
                    "relative w-28 h-[17.7px] rounded-xl overflow-hidden border-2 transition-all shrink-0 aspect-[1.58/1]",
                    selectedImageIndex === idx ? "border-amber-400 scale-110 shadow-xl shadow-amber-400/30" : "border-white/5 opacity-30 hover:opacity-100"
                  )}
                >
                  <Image src={thumb.url} alt={`Thumbnail ${idx}`} fill className="object-cover" />
                </button>
              ))}
            </div>

            <Button 
              variant="outline" 
              onClick={() => setSelectedImageIndex(null)}
              className="mt-12 rounded-full border-white/10 bg-white/5 text-white hover:bg-white/10 hover:border-white/20 px-8"
            >
              <Grid className="mr-2 h-4 w-4" /> Return to Gallery Grid
            </Button>

            <BrandingBlock className="mt-12 opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500" />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
