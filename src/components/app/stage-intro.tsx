'use client';

import { BatteryFull, Cloud, TrendingUp, Bot, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Image from 'next/image';
import { useState } from 'react';
import { askAiAboutBreed } from '@/app/actions';
import ReactMarkdown from 'react-markdown';
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';
import Link from 'next/link';
import { useLayout } from '@/components/app/LayoutProvider';
import { BrandingBlock } from '@/components/app/BrandingBlock';
import { cn } from '@/lib/utils';

/**
 * ScooperInsight ® — Stage Intro Component
 * Resolved empty string 'src' error for next/image by using explicit null fallbacks.
 */
const HERO_FRONT_URL = PlaceHolderImages.find(img => img.id === 'leash-primary')?.imageUrl || null;
const HERO_REAR_URL = PlaceHolderImages.find(img => img.id === 'leash-back')?.imageUrl || null;

type StageIntroProps = {
  nextStage: () => void;
};

export default function StageIntro({ nextStage }: StageIntroProps) {
  const [selectedBreed, setSelectedBreed] = useState<string>('');
  const [aiResponse, setAiResponse] = useState<string>('');
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const { mode } = useLayout();

  const handleAskAi = async () => {
    if (!selectedBreed) return;
    setIsLoadingAi(true);
    setAiError(null);
    setAiResponse('');
    try {
      const response = await askAiAboutBreed(selectedBreed);
      setAiResponse(response);
    } catch (err) {
      setAiError('Unable to retrieve health data.');
    } finally {
      setIsLoadingAi(false);
    }
  };

  const popularBreeds = [
    'Labrador Retriever', 'French Bulldog', 'Golden Retriever', 'German Shepherd', 
    'Poodle', 'Bulldog', 'Beagle', 'Rottweiler'
  ];

  const allBreeds = [
    'Labrador Retriever', 'French Bulldog', 'German Shepherd', 'Golden Retriever', 'Bulldog',
    'Poodle', 'Beagle', 'Rottweiler', 'Dachshund', 'Corgi', 'Australian Shepherd', 'Boxer'
  ];

  const getBreedHardwareImage = (breedName: string): ImagePlaceholder => {
    const breed = breedName.toLowerCase();
    if (breed.includes('french') || breed.includes('bulldog') || breed.includes('beagle')) {
      return PlaceHolderImages.find(img => img.id === 'badu-55') || PlaceHolderImages[0];
    }
    if (breed.includes('shepherd') || breed.includes('rottweiler')) {
      return PlaceHolderImages.find(img => img.id === 'rwal') || PlaceHolderImages[0];
    }
    return PlaceHolderImages[0];
  };

  return (
    <div className={cn(
      "text-center py-12 animate-fade-in w-full mx-auto px-4 flex flex-col items-center",
      mode === 'compact' ? "max-w-md" : "max-w-6xl"
    )}>
      <div className="w-full mb-12">
        <ScrollArea className="w-full whitespace-nowrap">
          <div className="flex gap-6 p-2">
            {HERO_FRONT_URL && (
              <div className="flex-shrink-0 w-[90%] sm:w-[400px] relative aspect-[1.58/1] rounded-3xl overflow-hidden shadow-2xl border border-white/5 bg-black group">
                <Image 
                  src={HERO_FRONT_URL} 
                  alt="ScooperInsight ® Premium Hardware Front" 
                  fill 
                  className="object-contain group-hover:scale-105 transition-transform duration-700"
                  priority
                />
              </div>
            )}
            {HERO_REAR_URL && (
              <div className="flex-shrink-0 w-[90%] sm:w-[400px] relative aspect-[1.58/1] rounded-3xl overflow-hidden shadow-2xl border border-white/5 bg-black group">
                <Image 
                  src={HERO_REAR_URL} 
                  alt="ScooperInsight ® Premium Hardware Rear" 
                  fill 
                  className="object-contain group-hover:scale-105 transition-transform duration-700"
                  priority
                />
              </div>
            )}
          </div>
          <ScrollBar orientation="horizontal" className="h-1.5 bg-white/5" />
        </ScrollArea>
      </div>
      
      <h2 className="text-4xl font-extrabold text-foreground mt-12 mb-4 font-headline tracking-tight">
        Health Insights in Every Scoop
      </h2>
      <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
        Revolutionary NIR technology analyzes your dog's waste in seconds,
        providing veterinary-grade health insights right from your daily walk.
      </p>

      <Button
        onClick={nextStage}
        size="lg"
        className="bg-[#3E8C74] hover:bg-[#2E6B54] text-white h-14 px-8 text-lg font-bold rounded-2xl shadow-xl transition-all transform hover:-translate-y-1"
      >
        Initiate Protocol Pipeline
      </Button>

      <div className={cn(
        "grid gap-6 mt-16 mx-auto w-full",
        mode === 'compact' ? "grid-cols-1" : "grid-cols-3 max-w-4xl"
      )}>
        {[
          { icon: BatteryFull, title: "All-Day Battery", sub: "Scan throughout the day", color: "text-[#3E8C74]" },
          { icon: Cloud, title: "Cloud Access", sub: "Sync data automatically", color: "text-[#6BAECF]" },
          { icon: TrendingUp, title: "Vet Data Export", sub: "Clinical Journal Access", color: "text-[#EEB77E]" }
        ].map((item, i) => (
          <Card key={i} className="border-white/5 bg-white/5">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center mx-auto mb-3">
                <item.icon className={cn("w-6 h-6", item.color)} />
              </div>
              <h3 className="font-bold text-foreground mb-1">{item.title}</h3>
              <p className="text-xs text-muted-foreground uppercase tracking-widest">{item.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className={cn("mx-auto mt-16 w-full mb-12", mode === 'compact' ? "" : "max-w-4xl")}>
        <Card className="border-white/10 bg-white/5 overflow-hidden">
          <CardHeader className="bg-white/5 border-b border-white/5">
            <CardTitle className="flex items-center justify-center text-xl font-bold text-foreground font-playfair italic">
              <Bot className="mr-3 text-amber-500" />
              Breed Intelligence Engine
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Select onValueChange={setSelectedBreed} value={selectedBreed}>
                <SelectTrigger className="w-full sm:w-72 bg-white/5 border-white/10 h-12">
                  <SelectValue placeholder="Select a breed..." />
                </SelectTrigger>
                <SelectContent className="bg-[#1a1f2e] border-white/10 text-white">
                  <ScrollArea className="h-72">
                    {allBreeds.map(breed => (
                      <SelectItem key={breed} value={breed} className="hover:bg-white/5">{breed}</SelectItem>
                    ))}
                  </ScrollArea>
                </SelectContent>
              </Select>
              <Button onClick={handleAskAi} disabled={!selectedBreed || isLoadingAi} className="w-full sm:w-auto h-12 px-8 font-bold">
                {isLoadingAi ? 'Synthesizing...' : 'Request Insights'}
              </Button>
            </div>
            {aiResponse && (
               <Card className="bg-[#3E8C74]/5 border-[#3E8C74]/20">
                 <CardContent className="p-6">
                    <div className="prose prose-sm dark:prose-invert max-w-none text-left">
                      <ReactMarkdown>{aiResponse}</ReactMarkdown>
                    </div>
                 </CardContent>
               </Card>
            )}
          </CardContent>
        </Card>
      </div>

      <BrandingBlock className="pt-20 opacity-30 grayscale hover:opacity-100 transition-all duration-700" />
    </div>
  );
}
