'use client';

import React, { useState, useEffect } from 'react';
import { AuthForm } from '@/components/app/AuthForm';
import { BreedCard } from '@/components/app/BreedCard';
import { ClaimDeviceForm } from '@/components/app/ClaimDeviceForm';
import { PetDashboard } from '@/components/PetDashboard';
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function AppFlow() {
  const [user, setUser] = useState<any | null>(null);
  const [pet, setPet] = useState<any | null>(null);
  const [device, setDevice] = useState<any | null>(null);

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

  const handleAuth = (authedUser: any) => {
    // The AuthForm already sets the accountId in localStorage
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

  const popularBreeds = [
    'Labrador Retriever', 'French Bulldog', 'Golden Retriever'
  ];

  const getBreedImage = (breedName: string): ImagePlaceholder => {
    const breedKeywords = breedName.toLowerCase().split(' ');
    const image = PlaceHolderImages.find(img => 
      breedKeywords.some(keyword => img.imageHint.includes(keyword))
    );
    return image || PlaceHolderImages[0];
  };
  
  const renderContent = () => {
    if (!user) {
        return (
            <div className="w-full">
                <h2 className="text-3xl font-bold text-center mb-8 text-white">Welcome to ScooperInsight</h2>
                <AuthForm onAuth={handleAuth} />
            </div>
        );
    }
  
    if (!pet) {
      const accountId = user.accountId;
      return (
        <div className="w-full max-w-4xl">
            <Card>
                <CardHeader>
                    <CardTitle className="text-center text-2xl font-bold text-foreground">Select a Breed to Start</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {popularBreeds.map(breed => (
                            <BreedCard
                                key={breed}
                                breed={breed}
                                image={getBreedImage(breed)}
                                accountId={accountId}
                                onPetCreated={handlePetCreated}
                            />
                        ))}
                    </div>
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
  
    return (
        <Card className="w-full max-w-5xl">
            <CardContent className="p-6">
                <PetDashboard petId={pet.id} deviceId={device.deviceId} />
            </CardContent>
        </Card>
    );
  }

  return (
    <div className={`flex flex-grow items-center justify-center w-full min-h-full ${!user ? 'bg-gradient-to-br from-green-900 to-gray-900' : ''}`}>
        {renderContent()}
    </div>
  );
}
