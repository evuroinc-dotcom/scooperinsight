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
import { useLayout } from '@/app/layout';
import { cn } from '@/lib/utils';

const LOGO_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9843037033-ce692.firebasestorage.app/o/Screenshot_20251002-162912.png?alt=media&token=e5c5b276-dca3-41df-9cb4-8a28bbd427e2";
const HERO_FRONT_URL = PlaceHolderImages.find(img => img.id === 'leash-primary')?.imageUrl || '';
const HERO_REAR_URL = PlaceHolderImages.find(img => img.id === 'leash-back')?.imageUrl || '';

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
      setAiError('Sorry, I was unable to retrieve health information for that breed.');
    } finally {
      setIsLoadingAi(false);
    }
  };

  const popularBreeds = [
    'Labrador Retriever', 'French Bulldog', 'Golden Retriever', 'German Shepherd', 
    'Poodle', 'Bulldog', 'Beagle', 'Rottweiler', 'Dachshund', 'Corgi', 'Australian Shepherd', 'Boxer'
  ];

  const getBreedHardwareImage = (breedName: string): ImagePlaceholder => {
    const breed = breedName.toLowerCase();
    if (breed.includes('french') || breed.includes('bulldog') || breed.includes('beagle') || breed.includes('corgi')) {
      return PlaceHolderImages.find(img => img.id === 'badu-55') || PlaceHolderImages[0];
    }
    if (breed.includes('shepherd') || breed.includes('rottweiler') || breed.includes('boxer')) {
      return PlaceHolderImages.find(img => img.id === 'rwal') || PlaceHolderImages[0];
    }
    return PlaceHolderImages[0];
  };

  const allBreeds = [
    'Labrador Retriever', 'French Bulldog', 'German Shepherd', 'Golden Retriever', 'Bulldog',
    'Poodle', 'Beagle', 'Rottweiler', 'German Shorthaired Pointer', 'Dachshund',
    'Pembroke Welsh Corgi', 'Australian Shepherd', 'Yorkshire Terrier', 'Boxer', 'Great Dane',
    'Siberian Husky', 'Cavalier King Charles Spaniel', 'Doberman Pinscher', 'Miniature Schnauzer',
    'Shih Tzu', 'Boston Terrier', 'Bernese Mountain Dog', 'Pomeranian', 'Havanese',
    'Shetland Sheepdog', 'Brittany', 'Springer Spaniel', 'Pug', 'Cocker Spaniel',
    'Border Collie', 'Mastiff', 'Chihuahua', 'Basset Hound', 'Newfoundland', 'Belgian Malinois',
    'Rhodesian Ridgeback', 'West Highland White Terrier', 'Maltese', 'Shiba Inu',
    'Bloodhound', 'Bull Terrier', 'Dalmatian', 'Bichon Frise', 'Akita', 'Collie',
    'Papillon', 'Weimaraner', 'Saint Bernard', 'Vizsla', 'Portuguese Water Dog',
    'Soft Coated Wheaten Terrier', 'Chinese Shar-Pei', 'Chesapeake Bay Retriever',
    'Alaskan Malamute', 'Scottish Terrier', 'Australian Cattle Dog', 'Cairn Terrier',
    'Airedale Terrier', 'Samoyed', 'Giant Schnauzer', 'Irish Setter', 'Lhasa Aprso',
    'Old English Sheepdog', 'Great Pyrenees', 'Wirehaired Pointing Griffon', 'Basenji',
    'English Springer Spaniel', 'Staffordshire Bull Terrier', 'Whippet', 'Italian Greyhound',
    'Brussels Griffon', 'Chow Chow', 'Greyhound', 'Jack Russell Terrier', 'Afghan Hound',
    'American Staffordshire Terrier', 'Anatolian Shepherd', 'Bearded Collie',
    'Bouvier des Flandres', 'Cardigan Welsh Corgi', 'English Cocker Spaniel', 'English Setter',
    'Field Spaniel', 'Finnish Spitz', 'Flat-Coated Retriever', 'Gordon Setter',
    'Irish Wolfhound', 'Keeshond', 'Norwegian Elkhound', 'Pointer', 'Saluki',
    'Standard Schnauzer', 'Welsh Springer Spaniel', 'Welsh Terrier'
  ];

  const BrandingBlock = () => (
    <div className="flex flex-col items-center">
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

  return (
    <div className={cn(
      "text-center py-12 animate-fade-in w-full mx-auto px-4 flex flex-col items-center",
      mode === 'compact' ? "max-w-md" : "max-w-6xl"
    )}>
      <div className="w-full mb-12">
        <ScrollArea className="w-full whitespace-nowrap">
          <div className="flex gap-6 p-2">
            <div className="flex-shrink-0 w-[90%] sm:w-[400px] relative aspect-[1.58/1] rounded-3xl overflow-hidden shadow-2xl border border-white/5 bg-black group">
              <Image 
                src={HERO_FRONT_URL} 
                alt="ScooperInsight Premium Hardware Front" 
                fill 
                className="object-contain group-hover:scale-105 transition-transform duration-700"
                priority
              />
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-black/60 backdrop-blur-md rounded-xl border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-[10px] text-amber-400 font-mono font-bold tracking-widest uppercase">Omaxy Front Perspective</span>
              </div>
            </div>
            <div className="flex-shrink-0 w-[90%] sm:w-[400px] relative aspect-[1.58/1] rounded-3xl overflow-hidden shadow-2xl border border-white/5 bg-black group">
              <Image 
                src={HERO_REAR_URL} 
                alt="ScooperInsight Premium Hardware Rear" 
                fill 
                className="object-contain group-hover:scale-105 transition-transform duration-700"
                priority
              />
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-black/60 backdrop-blur-md rounded-xl border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-[10px] text-amber-400 font-mono font-bold tracking-widest uppercase">Omaxy Rear Perspective</span>
              </div>
            </div>
          </div>
          <ScrollBar orientation="horizontal" className="h-1.5 bg-white/5" />
        </ScrollArea>
      </div>

      <BrandingBlock />
      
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
        className="bg-gradient-to-r from-primary to-success text-primary-foreground h-14 px-8 text-lg font-semibold hover:shadow-xl transition-all transform hover:scale-105"
      >
        See How It Works
      </Button>
      
      <div className={cn(
        "grid gap-6 mt-16 mx-auto w-full",
        mode === 'compact' ? "grid-cols-1" : "grid-cols-3 max-w-4xl"
      )}>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mx-auto mb-3">
              <BatteryFull className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-1">All-Day Battery</h3>
            <p className="text-sm text-muted-foreground">Scan throughout the day</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mx-auto mb-3">
              <Cloud className="w-6 h-6 text-success" />
            </div>
            <h3 className="font-semibold text-foreground mb-1">Cloud Access</h3>
            <p className="text-sm text-muted-foreground">Sync data automatically</p>
          </CardContent>
        </Card>
        <Link href="/enhanced-report" className="block rounded-lg transition-all transform hover:scale-105 hover:shadow-xl">
          <Card className="h-full">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mx-auto mb-3">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">Vet Data Import</h3>
              <p className="text-sm text-muted-foreground">Share insights easily</p>
            </CardContent>
          </Card>
        </Link>
      </div>

       <div className={cn("mx-auto mt-16 w-full", mode === 'compact' ? "" : "max-w-4xl")}>
        <Card>
          <CardHeader>
            <CardTitle className="text-center text-2xl font-bold text-foreground">Recommended Hardware for Breeds</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className={cn(
              "grid gap-4 text-muted-foreground",
              mode === 'compact' ? "grid-cols-2" : "grid-cols-3 md:grid-cols-4"
            )}>
              {popularBreeds.map((breed) => {
                  const image = getBreedHardwareImage(breed);
                  return (
                    <li key={breed} className="text-center p-2 rounded-md hover:bg-secondary transition-colors">
                      <div className="w-24 h-24 mx-auto mb-2 rounded-full overflow-hidden relative">
                        <Image
                          src={image.imageUrl}
                          alt={breed}
                          fill
                          className="object-cover"
                          data-ai-hint={image.imageHint}
                        />
                      </div>
                      <span className="text-[10px] block mb-1 font-bold uppercase tracking-widest text-primary">{image.id}</span>
                      <span className="text-xs">{breed}</span>
                    </li>
                  )
                })}
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className={cn("mx-auto mt-16 w-full mb-12", mode === 'compact' ? "" : "max-w-4xl")}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-center text-2xl font-bold text-foreground">
              <Bot className="mr-2" />
              Ask AI About Breed Health
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col sm:flex-row items-center gap-4">
               <Select onValueChange={setSelectedBreed} value={selectedBreed}>
                <SelectTrigger className="w-full sm:w-72">
                  <SelectValue placeholder="Select a breed..." />
                </SelectTrigger>
                <SelectContent>
                  <ScrollArea className="h-72">
                    {allBreeds.map(breed => (
                      <SelectItem key={breed} value={breed}>{breed}</SelectItem>
                    ))}
                  </ScrollArea>
                </SelectContent>
              </Select>
              <Button onClick={handleAskAi} disabled={!selectedBreed || isLoadingAi} className="w-full sm:w-auto">
                {isLoadingAi ? 'Thinking...' : 'Get Health Insights'}
              </Button>
            </div>
            {isLoadingAi && (
              <div className="flex items-center justify-center p-8">
                <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                <p className="ml-4 text-muted-foreground">Fetching AI insights...</p>
              </div>
            )}
            {aiError && (
              <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-md flex items-center text-destructive">
                <AlertCircle className="w-5 h-5 mr-3" />
                <span>{aiError}</span>
              </div>
            )}
            {aiResponse && (
               <Card className="bg-secondary/50">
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

    </div>
  );
}
