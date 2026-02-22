'use client';

import React, { useState, useEffect } from 'react';
import { AuthForm } from '@/components/app/AuthForm';
import { BreedCard } from '@/components/app/BreedCard';
import { ClaimDeviceForm } from '@/components/app/ClaimDeviceForm';
import { PetDashboard } from '@/components/PetDashboard';
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import StageIntro from './stage-intro';
import StageScoop from './stage-scoop';
import StageScan from './stage-scan';
import StageUpload from './stage-upload';
import StageAnalysis from './stage-analysis';
import { Button } from '../ui/button';
import { BreedSearchAutocomplete } from './BreedSearchAutocomplete';

export function AppFlow() {
  const [user, setUser] = useState<any | null>(null);
  const [pet, setPet] = useState<any | null>(null);
  const [device, setDevice] = useState<any | null>(null);
  const [breedSearch, setBreedSearch] = useState('');
  const [demoStage, setDemoStage] = useState(0);

  // This effect checks localStorage to see if the user was "logged in"
  // and rehydrates the state of the demo.
  useEffect(() => {
    const accountId = localStorage.getItem('si_accountId');
    if (accountId) {
      setUser({ accountId });
    }
    
    const petData = localStorage.getItem('si_pet');
    if (petData) {
      setPet(JSON.parse(petData));
    }

    const deviceData = localStorage.getItem('si_device');
    if (deviceData) {
      setDevice(JSON.parse(deviceData));
    }
  }, []);

  useEffect(() => {
    if (demoStage > 4) {
        const timer = setTimeout(() => setDemoStage(0), 3000); // Show last stage for a bit
        return () => clearTimeout(timer);
    }
  }, [demoStage]);

  const handleAuth = (authedUser: any) => {
    setUser(authedUser);
  };
  
  const handlePetCreated = (createdPet: any) => {
    localStorage.setItem('si_pet', JSON.stringify(createdPet));
    setPet(createdPet);
  };

  const handleDeviceClaimed = (claimedDevice: any) => {
    localStorage.setItem('si_device', JSON.stringify(claimedDevice));
    setDevice(claimedDevice);
  };
  
  const startDemo = () => setDemoStage(1);
  const nextDemoStage = () => setDemoStage(s => s + 1);

  const allBreeds = [
    'Labrador Retriever',
    'French Bulldog',
    'German Shepherd',
    'Golden Retriever',
    'Bulldog',
    'Poodle',
    'Beagle',
    'Rottweiler',
    'German Shorthaired Pointer',
    'Dachshund',
    'Pembroke Welsh Corgi',
    'Australian Shepherd',
    'Yorkshire Terrier',
    'Boxer',
    'Great Dane',
    'Siberian Husky',
    'Cavalier King Charles Spaniel',
    'Doberman Pinscher',
    'Miniature Schnauzer',
    'Shih Tzu',
    'Boston Terrier',
    'Bernese Mountain Dog',
    'Pomeranian',
    'Havanese',
    'Shetland Sheepdog',
    'Brittany',
    'Springer Spaniel',
    'Pug',
    'Cocker Spaniel',
    'Border Collie',
    'Mastiff',
    'Chihuahua',
    'Basset Hound',
    'Newfoundland',
    'Belgian Malinois',
    'Rhodesian Ridgeback',
    'West Highland White Terrier',
    'Maltese',
    'Shiba Inu',
    'Bloodhound',
    'Bull Terrier',
    'Dalmatian',
    'Bichon Frise',
    'Akita',
    'Collie',
    'Papillon',
    'Weimaraner',
    'Saint Bernard',
    'Vizsla',
    'Portuguese Water Dog',
    'Soft Coated Wheaten Terrier',
    'Chinese Shar-Pei',
    'Chesapeake Bay Retriever',
    'Alaskan Malamute',
    'Scottish Terrier',
    'Australian Cattle Dog',
    'Cairn Terrier',
    'Airedale Terrier',
    'Samoyed',
    'Giant Schnauzer',
    'Irish Setter',
    'Lhasa Apso',
    'Old English Sheepdog',
    'Great Pyrenees',
    'Wirehaired Pointing Griffon',
    'Basenji',
    'English Springer Spaniel',
    'Staffordshire Bull Terrier',
    'Whippet',
    'Italian Greyhound',
    'Brussels Griffon',
    'Chow Chow',
    'Greyhound',
    'Jack Russell Terrier',
    'Afghan Hound',
    'American Staffordshire Terrier',
    'Anatolian Shepherd',
    'Bearded Collie',
    'Bouvier des Flandres',
    'Cardigan Welsh Corgi',
    'English Cocker Spaniel',
    'English Setter',
    'Field Spaniel',
    'Finnish Spitz',
    'Flat-Coated Retriever',
    'Gordon Setter',
    'Irish Wolfhound',
    'Keeshond',
    'Norwegian Elkhound',
    'Pointer',
    'Saluki',
    'Standard Schnauzer',
    'Welsh Springer Spaniel',
    'Welsh Terrier'
  ];

  const popularBreeds = [
    'Labrador Retriever', 'French Bulldog', 'Golden Retriever'
  ];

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
                <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-primary to-success rounded-full flex items-center justify-center shadow-lg">
                    <svg width="48" height="48" viewBox="0 0 250 80" className="text-primary-foreground" fill="currentColor">
                        <text x="10" y="55" fontFamily="serif" fontSize="35" fontWeight="bold" letterSpacing="1">
                            <tspan>E</tspan><tspan>V</tspan><tspan>U</tspan><tspan>R</tspan><tspan>O</tspan>
                        </text>
                        <line x1="10" y1="65" x2="140" y2="65" stroke="currentColor" strokeWidth="1" />
                    </svg>
                </div>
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
      const accountId = user.accountId;
      return (
        <div className="w-full max-w-4xl mx-auto p-4">
            <div className="text-center mb-8 bg-card p-8 rounded-lg shadow-sm">
                <h2 className="text-3xl font-bold flex items-center justify-center">
                    <span className="text-4xl mr-3">🐶</span> ScooperLeash™
                </h2>
                <h3 className="text-2xl font-semibold text-foreground mt-6 tracking-tight">
                    Turning Daily Pet Care Into Actionable Health Intelligence
                </h3>
                <p className="text-muted-foreground mt-3 max-w-3xl mx-auto">
                    ScooperLeash is a smart leash and scoop system that transforms routine pet care into meaningful, non-invasive health insight. By activating only during natural care moments, ScooperLeash captures valuable metabolic and exertion signals without continuous monitoring, medical claims, or behavioral disruption.
                </p>
                <p className="font-semibold text-foreground mt-4 italic">
                    This is ambient intelligence for pet care — designed for scale.
                </p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle className="text-center text-2xl font-bold text-foreground">Select a Breed to Start</CardTitle>
                    <div className="pt-4 px-4 relative">
                        <BreedSearchAutocomplete
                          breeds={allBreeds}
                          value={breedSearch}
                          onValueChange={setBreedSearch}
                          placeholder="Search for a breed to see suggestions..."
                        />
                    </div>
                </CardHeader>
                <CardContent>
                    <ScrollArea className="h-[50vh]">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4">
                          {breedsInGrid.map(breed => (
                              <BreedCard
                                  key={breed}
                                  breed={breed}
                                  image={getBreedImage(breed)}
                                  accountId={accountId}
                                  onPetCreated={handlePetCreated}
                              />
                          ))}
                      </div>
                    </ScrollArea>
                </CardContent>
            </Card>
        </div>
      );
    }
  
    if (!device) {
      return (
        <ClaimDeviceForm
          accountId={user.accountId}
          petId={pet.id}
          onClaimed={handleDeviceClaimed}
        />
      );
    }
  
    return <StageIntro nextStage={startDemo} />;
  }
  
  const backgroundClass = !user
    ? 'bg-gradient-to-br from-green-900 to-gray-900'
    : user && !pet
    ? 'bg-gradient-to-br from-rose-100 via-pink-100 to-amber-100'
    : '';

  return (
    <div className={`flex flex-grow items-center justify-center w-full min-h-full ${backgroundClass}`}>
        {renderContent()}
    </div>
  );
}
