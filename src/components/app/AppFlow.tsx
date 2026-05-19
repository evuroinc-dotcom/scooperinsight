'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { AuthForm } from '@/components/app/AuthForm';
import { BreedCard } from '@/components/app/BreedCard';
import { ClaimDeviceForm } from '@/components/app/ClaimDeviceForm';
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import StageIntro from './stage-intro';
import StageScoop from './stage-scoop';
import StageScan from './stage-scan';
import StageUpload from './stage-upload';
import StageAnalysis from './stage-analysis';
import { BreedSearchAutocomplete } from './BreedSearchAutocomplete';

export function AppFlow() {
  const [user, setUser] = useState<any | null>(null);
  const [pet, setPet] = useState<any | null>(null);
  const [device, setDevice] = useState<any | null>(null);
  const [breedSearch, setBreedSearch] = useState('');
  const [demoStage, setDemoStage] = useState(0);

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

  const searchSuggestions = breedSearch
    ? allBreeds.filter(breed => breed.toLowerCase().includes(breedSearch.toLowerCase()))
    : [];

  const breedsInGrid = breedSearch ? searchSuggestions : popularBreeds;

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
            <div className="w-full max-w-4xl mx-auto p-4 flex flex-col items-center">
                <Link href="/" className="group flex flex-col items-center">
                  <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-primary to-success rounded-full flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
                      <svg width="48" height="48" viewBox="0 0 250 80" className="text-primary-foreground" fill="currentColor">
                          <text x="10" y="55" fontFamily="serif" fontSize="35" fontWeight="bold" letterSpacing="1">
                              <tspan>E</tspan><tspan>V</tspan><tspan>U</tspan><tspan>R</tspan><tspan>O</tspan>
                          </text>
                          <line x1="10" y1="65" x2="140" y2="65" stroke="currentColor" strokeWidth="1" />
                      </svg>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-amber-400 font-bold mb-6">
                    Daily Wellness Index
                  </span>
                  <span className="text-[8px] uppercase tracking-[0.3em] text-white/30 font-mono mb-10 group-hover:text-white/50 transition-colors">
                    Design by Maximuseneca
                  </span>
                </Link>
                <h2 className="text-4xl font-extrabold text-white mb-4 font-headline tracking-tight text-center">
                    Health Insights in Every Scoop
                </h2>
                <p className="text-xl text-green-200/80 mb-8 max-w-2xl mx-auto text-center">
                    Revolutionary NIR technology analyzes your dog's waste in seconds, providing veterinary-grade health insights right from your daily walk.
                </p>
                <div className="w-full max-w-md">
                    <AuthForm onAuth={handleAuth} />
                </div>
            </div>
        );
    }
  
    if (!pet) {
      return (
        <div className="w-full max-w-4xl mx-auto p-4">
            <Card className="border-none shadow-2xl bg-card/80 backdrop-blur-sm overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-[#fffcf0] to-[#fef3c7] p-8 text-center border-b border-amber-200/30">
                    <CardTitle className="text-4xl font-bold font-playfair text-espresso italic">
                        Scooper<span className="font-normal not-italic opacity-70">Insight</span>
                    </CardTitle>
                    <p className="text-amber-500 text-[10px] font-bold uppercase tracking-[0.2em] mt-6">Daily Wellness Index</p>
                    <p className="text-amber-900/60 mt-6 text-sm font-medium uppercase tracking-[0.1em]">Design by Maximuseneca</p>
                    <div className="mt-8 relative max-w-md mx-auto">
                        <BreedSearchAutocomplete
                          breeds={allBreeds}
                          value={breedSearch}
                          onValueChange={setBreedSearch}
                          placeholder="Search 200+ breeds..."
                        />
                    </div>
                </CardHeader>
                <CardContent className="p-8">
                    <ScrollArea className="h-[50vh]">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          {breedsInGrid.map(breed => (
                              <BreedCard
                                  key={breed}
                                  breed={breed}
                                  image={getBreedImage(breed)}
                                  accountId={user.accountId}
                                  onPetCreated={handlePetCreated}
                              />
                          ))}
                      </div>
                    </ScrollArea>
                </CardContent>
            </Card>
            <div className="mt-6 text-center">
                <span className="text-[9px] uppercase tracking-[0.3em] text-muted-foreground/60 font-mono">
                    Design by Maximuseneca
                </span>
            </div>
        </div>
      );
    }
  
    if (!device) {
      return (
        <ClaimDeviceForm
          accountId={user.accountId}
          pet={pet}
          onClaimed={handleDeviceClaimed}
          onResetPet={handleResetPet}
        />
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
    <div className={`flex flex-grow items-center justify-center w-full min-h-full ${backgroundClass}`}>
        {renderContent()}
    </div>
  );
}
