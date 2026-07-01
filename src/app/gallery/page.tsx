'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, X, Play, Info, Search, Grid } from 'lucide-react';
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
import { BrandingBlock } from '@/components/app/BrandingBlock';

const VIDEO_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9893300227-892de.firebasestorage.app/o/grok-video-4f13e65f-4234-4259-b8f2-8efa1ad8d73f.mp4?alt=media&token=da3c6fcc-abb2-41d0-8624-1c49f8470dd9";
const YOUTUBE_SHORT_ID = "pjLxG9KawF0";

const GLOSSY_BTN_CLASS = "h-10 w-10 rounded-full bg-white/10 backdrop-blur-md border border-white/30 shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:bg-white/20 hover:border-white/50 transition-all flex items-center justify-center text-white cursor-pointer z-[130] pointer-events-auto";

export default function GalleryPage() {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [modalApi, setModalApi] = useState<CarouselApi>();

  const thumbnails = [
    { id: 'leash-primary', url: PlaceHolderImages.find(img => img.id === 'leash-primary')?.imageUrl || '', hint: 'leash rope', title: 'Omaxy Primary' },
    { id: 'leash-back', url: PlaceHolderImages.find(img => img.id === 'leash-back')?.imageUrl || '', hint: 'smart leash', title: 'Omaxy Rear' },
    { id: 'badu-55', url: PlaceHolderImages.find(img => img.id === 'badu-55')?.imageUrl || '', hint: 'badu leash', title: 'BaDu-55' },
    { id: 'omaxy-scoop', url: PlaceHolderImages.find(img => img.id === 'omaxy-scoop')?.imageUrl || '', hint: 'omaxy scoop', title: 'Omaxy Scoop' },
    { id: 'rwal', url: PlaceHolderImages.find(img => img.id === 'rwal')?.imageUrl || '', hint: 'rwal leash', title: 'Rwal' },
    { id: 'v7', url: PlaceHolderImages.find(img => img.id === 'v7')?.imageUrl || '', hint: 'v7 leash', title: 'V7' },
    { id: 'omaxy-ref', url: PlaceHolderImages.find(img => img.id === 'omaxy-ref')?.imageUrl || '', hint: 'hardware reference', title: 'Omaxy Reference' },
    { id: 'omaxy-post', url: PlaceHolderImages.find(img => img.id === 'omaxy-post')?.imageUrl || '', hint: 'omaxy post', title: 'Omaxy Social' },
    { id: 'arctic-pro', url: PlaceHolderImages.find(img => img.id === 'leash-primary')?.imageUrl || '', hint: 'climbing rope', title: 'Arctic Pro' }
  ];

  return (
    <div className="min-h-screen bg-[#0d0f14] flex flex-col transition-all duration-500 w-full overflow-y-auto pb-32">
      <main className="flex-grow p-4 sm:p-8 flex flex-col items-center gap-12 max-w-7xl mx-auto w-full">
        
        <div className="w-full flex items-center justify-between border-b border-white/5 pb-6">
          <Link href="/" className="text-white/40 hover:text-white transition-colors flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
            <ArrowLeft size={14} /> Back
          </Link>
          <div className="text-right">
             <h1 className="text-xl font-bold text-white font-playfair italic">Media Registry</h1>
             <p className="text-[8px] uppercase tracking-[0.2em] text-amber-400 font-bold">Visual Archive</p>
          </div>
        </div>

        <div className="w-full flex flex-col gap-4">
           <div className="flex items-center gap-2 mb-2">
              <Play size={12} className="text-amber-400" />
              <span className="text-[10px] uppercase tracking-[0.4em] text-white/40 font-mono">EVURO_01</span>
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
              <span className="text-[10px] uppercase tracking-[0.4em] text-white/40 font-mono">Diagnostic Feed</span>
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

        <div className="w-full mt-12">
          <div className="flex items-center justify-between mb-6 px-2">
            <span className="text-[10px] uppercase tracking-[0.4em] text-amber-400/60 font-mono">Hardware Inspection</span>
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

        <footer className="mt-20 pt-12 border-t border-white/5 flex flex-col items-center gap-8 opacity-20 grayscale hover:opacity-60 transition-opacity duration-700">
          <BrandingBlock logoSize={10} hideSignature />
          <div className="text-[9px] uppercase tracking-[0.3em] text-slate-400 font-bold">
            © 2026 EVURO INC · ARCHIVAL_PROTO_V4
          </div>
        </footer>
      </main>

      <Dialog open={selectedImageIndex !== null} onOpenChange={() => setSelectedImageIndex(null)}>
        <DialogContent className="max-w-4xl w-[95vw] h-[95vh] bg-[#0d0f14]/98 border-white/10 p-0 flex flex-col items-center overflow-y-auto gap-0 shadow-2xl backdrop-blur-xl scrollbar-hide">
          <DialogTitle className="sr-only">Visual Inspection View</DialogTitle>
          
          <div className="sticky top-0 p-6 w-full flex justify-between items-center bg-black/60 backdrop-blur-xl z-[150] border-b border-white/5">
            <BrandingBlock logoSize={10} hideSignature />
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
                    modalApi?.selectedScrollSnap() === idx ? "border-amber-400 scale-110 shadow-xl shadow-amber-400/30" : "border-white/5 opacity-30 hover:opacity-100"
                  )}
                >
                  <Image src={thumb.url} alt={`Thumbnail ${idx}`} fill className="object-cover" />
                </button>
              ))}
            </div>

            <Button 
              variant="outline" 
              onClick={() => setSelectedImageIndex(null)}
              className="mt-12 rounded-full border-white/10 bg-white/5 text-white hover:bg-white/10 hover:border-white/20 px-8 h-12"
            >
              <Grid className="mr-2 h-4 w-4" /> Return to Archive
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
