
'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { AuthForm } from '@/components/app/AuthForm';
import { BreedCard } from '@/components/app/BreedCard';
import { ClaimDeviceForm } from '@/components/app/ClaimDeviceForm';
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import StageIntro from './stage-intro';
import StageScoop from './stage-scoop';
import StageScan from './stage-scan';
import StageUpload from './stage-upload';
import StageAnalysis from './stage-analysis';
import { BreedSearchAutocomplete } from './BreedSearchAutocomplete';
import { useLayout } from '@/app/layout';
import { cn } from '@/lib/utils';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi
} from "@/components/ui/carousel";
import { Maximize2, Minimize2, X, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';

const HERO_FRONT_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9893300227-892de.firebasestorage.app/o/omaxy.JPG?alt=media&token=f9e52831-1ec1-4b47-85aa-1dc122a6e243";
const HERO_REAR_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9893300227-892de.firebasestorage.app/o/omaxyback.JPG?alt=media&token=c6747db2-4d7e-4578-93e2-8ce3a174af75";
const HERO_MARKETING_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9893300227-892de.firebasestorage.app/o/ChatGPT%20Image%20Feb%2019%2C%202026%2C%2001_11_55%20PM.png?alt=media&token=a39a94a8-376c-44e6-a8ef-bc13871b2990";
const HERO_LIFESTYLE_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9893300227-892de.firebasestorage.app/o/dog%20walker%20%2Bomaxy.png?alt=media&token=ee940650-6d6b-4fe6-94a3-c792c21134c0";

const GLOSSY_BTN_CLASS = "h-10 w-10 rounded-full bg-white/10 backdrop-blur-md border border-white/30 shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:bg-white/20 hover:border-white/50 transition-all flex items-center justify-center text-white cursor-pointer z-20";

export function AppFlow() {
  const [user, setUser] = useState<any | null>(null);
  const [pet, setPet] = useState<any | null>(null);
  const [device, setDevice] = useState<any | null>(null);
  const [breedSearch, setBreedSearch] = useState('');
  const [demoStage, setDemoStage] = useState(0);
  const { mode, setMode } = useLayout();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [api, setApi] = useState<CarouselApi>();

  useEffect(() => {
    const accountId = localStorage.getItem('si_accountId');
    if (accountId) setUser({ accountId });
    
    const petData = localStorage.getItem('si_pet');
    if (petData) setPet(JSON.parse(petData));

    const deviceData = localStorage.getItem('si_device');
    if (deviceData) setDevice(JSON.parse(deviceData));
  }, []);

  useEffect(() => {
    if (demoStage > 4) {
        const timer = setTimeout(() => setDemoStage(0), 3000);
        return () => clearTimeout(timer);
    }
  }, [demoStage]);

  const handleAuth = (authedUser: any) => setUser(authedUser);
  const handlePetCreated = (createdPet: any) => {
    localStorage.setItem('si_pet', JSON.stringify(createdPet));
    setPet(createdPet);
  };
  const handleDeviceClaimed = (claimedDevice: any) => {
    localStorage.setItem('si_device', JSON.stringify(claimedDevice));
    setDevice(claimedDevice);
  };

  const handleResetPet = () => {
    localStorage.removeItem('si_pet');
    setPet(null);
  };
  
  const startDemo = () => setDemoStage(1);
  const nextDemoStage = () => setDemoStage(s => s + 1);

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

  const popularBreeds = ['Labrador Retriever', 'French Bulldog', 'Golden Retriever'];

  const getBreedImage = (breedName: string): ImagePlaceholder => {
    const breedKeywords = breedName.toLowerCase().split(' ');
    const image = PlaceHolderImages.find(img => 
      breedKeywords.some(keyword => img.imageHint.includes(keyword))
    );
    return image || PlaceHolderImages[0];
  };
  
  const renderContent = () => {
    if (demoStage === 1) return <StageScoop nextStage={nextDemoStage} />;
    if (demoStage === 2) return <StageScan nextStage={nextDemoStage} />;
    if (demoStage === 3) return <StageUpload nextStage={nextDemoStage} />;
    if (demoStage === 4) return <StageAnalysis nextStage={nextDemoStage} />;

    if (!user) {
        return (
            <div className={cn(
              "w-full mx-auto p-6 flex flex-col items-center flex-grow",
              mode === 'compact' ? "max-w-md" : "max-w-5xl"
            )}>
                <div className="w-full mb-8 relative group">
                  <Carousel className="w-full" opts={{ loop: true }} setApi={setApi}>
                    <CarouselContent>
                      <CarouselItem className="flex flex-col items-center cursor-pointer" onClick={() => api?.scrollNext()}>
                        <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black">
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
                        <span className="mt-2 text-[10px] uppercase tracking-widest text-white/40 font-mono">Omaxy Perspective 01 (Enlarged)</span>
                      </CarouselItem>
                      <CarouselItem className="flex flex-col items-center cursor-pointer" onClick={() => api?.scrollNext()}>
                        <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black">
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
                        <span className="mt-2 text-[10px] uppercase tracking-widest text-white/40 font-mono">Omaxy Perspective 02</span>
                      </CarouselItem>
                      <CarouselItem className="flex flex-col items-center cursor-pointer" onClick={() => api?.scrollNext()}>
                        <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black">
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
                        <span className="mt-2 text-[10px] uppercase tracking-widest text-white/40 font-mono">Omaxy Ultra Series</span>
                      </CarouselItem>
                      <CarouselItem className="flex flex-col items-center cursor-pointer" onClick={() => api?.scrollNext()}>
                        <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black">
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
                        <span className="mt-2 text-[10px] uppercase tracking-widest text-white/40 font-mono">Hardware in Motion</span>
                      </CarouselItem>
                    </CarouselContent>
                    
                    <div className="flex">
                      <CarouselPrevious className={cn(GLOSSY_BTN_CLASS, "left-4")} />
                      <CarouselNext className={cn(GLOSSY_BTN_CLASS, "right-4")} />
                    </div>
                  </Carousel>

                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={(e) => {
                      e.stopPropagation();
                      setMode(mode === 'compact' ? 'full' : 'compact');
                    }}
                    className="absolute top-4 right-16 z-10 rounded-full bg-black/40 backdrop-blur-md text-white border border-white/10 hover:bg-black/60 h-10 w-10 flex items-center justify-center"
                  >
                    {mode === 'compact' ? <Maximize2 size={16} /> : <Minimize2 size={16} />}
                  </Button>
                </div>
                
                <div className="flex flex-col items-center text-center">
                  <div className="font-playfair text-3xl text-white font-bold tracking-tight">Scooper<span className="text-amber-400 font-normal italic">Insight</span></div>
                  <div className="flex flex-col items-center relative h-[60px] justify-start">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-amber-400 font-bold mt-[12px] z-10">Daily Wellness Index</span>
                    <span className="text-[8px] uppercase tracking-[0.3em] text-[#39FF14] font-mono absolute top-[40px] whitespace-nowrap">
                      Design by Maximuseneca
                    </span>
                  </div>
                </div>
                <h2 className="text-3xl font-extrabold text-white mt-12 mb-4 font-headline tracking-tight text-center">
                    Health Insights in Every Scoop
                </h2>
                <p className="text-base text-green-200/80 mb-8 max-w-sm mx-auto text-center">
                    Revolutionary NIR technology analyzes your dog's waste in seconds, providing veterinary-grade health insights.
                </p>
                <div className="w-full max-w-md">
                    <AuthForm onAuth={handleAuth} />
                </div>
            </div>
        );
    }
  
    if (!pet) {
      return (
        <div className={cn(
          "w-full mx-auto p-4 flex-grow flex flex-col",
          mode === 'compact' ? "max-w-md" : "max-w-6xl"
        )}>
            <Card className="border-none shadow-2xl bg-card/80 backdrop-blur-sm overflow-hidden flex-grow flex flex-col">
                <CardHeader className="bg-gradient-to-r from-[#fffcf0] to-[#fef3c7] p-8 text-center border-b border-amber-200/30">
                    <div className="flex flex-col items-center">
                        <div className="font-playfair text-2xl text-slate-900 font-bold italic">
                            Scooper<span className="font-normal not-italic opacity-70">Insight</span>
                        </div>
                        <div className="flex flex-col items-center relative h-[60px] justify-start">
                          <span className="text-amber-500 text-[10px] font-bold uppercase tracking-[0.2em] mt-[12px] z-10">Daily Wellness Index</span>
                          <span className="text-[#39FF14] text-[8px] uppercase tracking-[0.3em] font-mono absolute top-[40px] whitespace-nowrap">Design by Maximuseneca</span>
                        </div>
                    </div>
                    <div className="mt-8 relative max-w-xs mx-auto">
                        <BreedSearchAutocomplete
                          breeds={allBreeds}
                          value={breedSearch}
                          onValueChange={setBreedSearch}
                          placeholder="Search 200+ breeds..."
                        />
                    </div>
                </CardHeader>
                <CardContent className="p-4 flex-grow">
                    <div className="h-[50vh] overflow-y-auto">
                      <div className={cn(
                        "grid gap-4",
                        mode === 'compact' ? "grid-cols-1" : "grid-cols-2 lg:grid-cols-3"
                      )}>
                          {(breedSearch ? allBreeds.filter(b => b.toLowerCase().includes(breedSearch.toLowerCase())) : popularBreeds).map(breed => (
                              <BreedCard
                                  key={breed}
                                  breed={breed}
                                  image={getBreedImage(breed)}
                                  accountId={user.accountId}
                                  onPetCreated={handlePetCreated}
                              />
                          ))}
                      </div>
                    </div>
                </CardContent>
            </Card>
        </div>
      );
    }
  
    if (!device) {
      return (
        <div className={cn(
          "w-full mx-auto flex-grow",
          mode === 'compact' ? "max-w-md" : "max-w-4xl"
        )}>
          <ClaimDeviceForm
            accountId={user.accountId}
            pet={pet}
            onClaimed={handleDeviceClaimed}
            onResetPet={handleResetPet}
          />
        </div>
      );
    }
  
    return <StageIntro nextStage={startDemo} />;
  }
  
  const backgroundClass = !user
    ? 'bg-gradient-to-br from-gray-900 to-black'
    : user && !pet
    ? 'bg-[#fffcf0]'
    : 'bg-background';

  return (
    <div className={cn(
      "flex flex-col flex-grow w-full min-h-full transition-colors duration-500",
      backgroundClass
    )}>
        {renderContent()}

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

