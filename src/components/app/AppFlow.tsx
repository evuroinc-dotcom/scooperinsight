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
import { Maximize2, Minimize2, X, Search, ChevronLeft, ChevronRight, Grid } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';

const HERO_IMAGES = [
  "https://firebasestorage.googleapis.com/v0/b/studio-9893300227-892de.firebasestorage.app/o/omaxy.JPG?alt=media&token=f9e52831-1ec1-4b47-85aa-1dc122a6e243",
  "https://firebasestorage.googleapis.com/v0/b/studio-9893300227-892de.firebasestorage.app/o/omaxyback.JPG?alt=media&token=c6747db2-4d7e-4578-93e2-8ce3a174af75",
  "https://firebasestorage.googleapis.com/v0/b/studio-9893300227-892de.firebasestorage.app/o/ChatGPT%20Image%20Feb%2019%2C%202026%2C%2001_11_55%20PM.png?alt=media&token=a39a94a8-376c-44e6-a8ef-bc13871b2990",
  "https://firebasestorage.googleapis.com/v0/b/studio-9893300227-892de.firebasestorage.app/o/dog%20walker%20%2Bomaxy.png?alt=media&token=ee940650-6d6b-4fe6-94a3-c792c21134c0",
  "https://firebasestorage.googleapis.com/v0/b/studio-9893300227-892de.firebasestorage.app/o/badu55.png?alt=media&token=d0c9439e-2756-4fea-9ecb-2238e4966a0d"
];

const GLOSSY_BTN_CLASS = "h-10 w-10 rounded-full bg-white/10 backdrop-blur-md border border-white/30 shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:bg-white/20 hover:border-white/50 transition-all flex items-center justify-center text-white cursor-pointer z-[130] pointer-events-auto";

const BrandingBlock = ({ className }: { className?: string }) => (
  <div className={cn("flex flex-col items-center", className)}>
    <div className="font-playfair text-2xl text-white font-bold tracking-tight leading-none">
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

export function AppFlow() {
  const [user, setUser] = useState<any | null>(null);
  const [pet, setPet] = useState<any | null>(null);
  const [device, setDevice] = useState<any | null>(null);
  const [breedSearch, setBreedSearch] = useState('');
  const [demoStage, setDemoStage] = useState(0);
  const { mode, setMode } = useLayout();
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [api, setApi] = useState<CarouselApi>();
  const [modalApi, setModalApi] = useState<CarouselApi>();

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
                      {HERO_IMAGES.map((url, idx) => (
                        <CarouselItem key={idx} className="flex flex-col items-center cursor-pointer" onClick={() => setSelectedImageIndex(idx)}>
                          <div className={cn(
                            "relative w-full aspect-square rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black",
                            idx === 0 ? "aspect-[4/5]" : "aspect-square"
                          )}>
                            <Image 
                              src={url} 
                              alt={`Hardware Perspective ${idx + 1}`} 
                              fill 
                              className={cn(
                                "object-cover transition-transform duration-700 pointer-events-none",
                                idx === 0 ? "scale-[1.85] group-hover:scale-[2.15]" : "scale-110 group-hover:scale-125"
                              )}
                              priority={idx === 0}
                            />
                            <div className="absolute bottom-4 right-4 bg-white/10 backdrop-blur-md p-3 rounded-full border border-white/20 text-white hover:bg-white/30 transition-all z-20">
                              <Search size={18} />
                            </div>
                          </div>
                          <span className="mt-2 text-[10px] uppercase tracking-widest text-white/40 font-mono">
                            Omaxy Perspective 0{idx + 1} {idx === 0 && "(Primary)"}
                          </span>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    
                    <div className="absolute inset-y-0 left-4 flex items-center z-50 pointer-events-none">
                      <CarouselPrevious className={cn(GLOSSY_BTN_CLASS, "static translate-y-0")} />
                    </div>
                    <div className="absolute inset-y-0 right-4 flex items-center z-50 pointer-events-none">
                      <CarouselNext className={cn(GLOSSY_BTN_CLASS, "static translate-y-0")} />
                    </div>
                  </Carousel>

                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={(e) => {
                      e.stopPropagation();
                      setMode(mode === 'compact' ? 'full' : 'compact');
                    }}
                    className="absolute top-4 right-4 z-[60] rounded-full bg-black/40 backdrop-blur-md text-white border border-white/10 hover:bg-black/60 h-10 w-10 flex items-center justify-center"
                  >
                    {mode === 'compact' ? <Maximize2 size={16} /> : <Minimize2 size={16} />}
                  </Button>
                </div>
                
                <BrandingBlock className="mb-8" />
                
                <h2 className="text-3xl font-extrabold text-white mt-4 mb-4 font-headline tracking-tight text-center">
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
                        <div className="flex flex-col items-center relative h-[60px] w-full">
                          <span className="text-amber-500 text-[10px] font-bold uppercase tracking-[0.2em] absolute top-[12px] whitespace-nowrap">Daily Wellness Index</span>
                          <span className="text-[#39FF14] text-[8px] uppercase tracking-[0.3em] font-mono absolute top-[52px] whitespace-nowrap">Design by Maximuseneca</span>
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
              <div className="relative w-full aspect-square md:aspect-[4/3] flex items-center justify-center p-4">
                <Carousel 
                  className="w-full h-full" 
                  opts={{ loop: true, startIndex: selectedImageIndex ?? 0 }} 
                  setApi={setModalApi}
                >
                  <CarouselContent className="h-full items-center">
                    {HERO_IMAGES.map((url, idx) => (
                      <CarouselItem key={idx} className="h-full flex items-center justify-center">
                        <div className="relative w-full h-full max-h-[70vh] aspect-square cursor-pointer" onClick={() => modalApi?.scrollNext()}>
                          <Image 
                            src={url} 
                            alt={`Standalone Inspection ${idx + 1}`} 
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
                {HERO_IMAGES.map((url, idx) => (
                  <button 
                    key={idx}
                    onClick={() => modalApi?.scrollTo(idx)}
                    className={cn(
                      "relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0",
                      selectedImageIndex === idx ? "border-amber-400 scale-110 shadow-xl shadow-amber-400/30" : "border-white/5 opacity-30 hover:opacity-100"
                    )}
                  >
                    <Image src={url} alt={`Thumbnail ${idx}`} fill className="object-cover" />
                  </button>
                ))}
              </div>

              <Button 
                variant="outline" 
                onClick={() => setSelectedImageIndex(null)}
                className="mt-12 rounded-full border-white/10 bg-white/5 text-white hover:bg-white/10 hover:border-white/20 px-8"
              >
                <Grid className="mr-2 h-4 w-4" /> Return to Dashboard
              </Button>

              <BrandingBlock className="mt-12 opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500" />
            </div>
          </DialogContent>
        </Dialog>
    </div>
  );
}
