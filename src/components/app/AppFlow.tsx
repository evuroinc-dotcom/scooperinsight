'use client';

import React, { useState, useEffect } from 'react';
import { AuthForm } from '@/components/app/AuthForm';
import { BreedCard } from '@/components/app/BreedCard';
import { ClaimDeviceForm } from '@/components/app/ClaimDeviceForm';
import { PetDashboard } from '@/components/PetDashboard';
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import StageIntro from './stage-intro';
import StageScoop from './stage-scoop';
import StageScan from './stage-scan';
import StageUpload from './stage-upload';
import StageAnalysis from './stage-analysis';
import { Button } from '../ui/button';

export function AppFlow() {
  const [user, setUser] = useState<any | null>(null);
  const [pet, setPet] = useState<any | null>(null);
  const [device, setDevice] = useState<any | null>(null);
  const [breedSearch, setBreedSearch] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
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
    'Affenpinscher', 'Afghan Hound', 'Aidi', 'Airedale Terrier', 'Akbash', 'Akita', 'Alano Español', 
    'Alapaha Blue Blood Bulldog', 'Alaskan Klee Kai', 'Alaskan Malamute', 'Alopekis', 'Alpine Dachsbracke', 
    'American Bulldog', 'American Bully', 'American Cocker Spaniel', 'American English Coonhound', 'American Eskimo Dog', 
    'American Foxhound', 'American Hairless Terrier', 'American Leopard Hound', 'American Pit Bull Terrier', 
    'American Staffordshire Terrier', 'American Water Spaniel', 'Appenzeller Sennenhund', 'Argentine Dogo', 'Ariegeois', 'Armant', 'Armenian Gampr dog', 'Artois Hound', 'Australian Cattle Dog', 'Australian Kelpie', 
    'Australian Shepherd', 'Australian Silky Terrier', 'Australian Stumpy Tail Cattle Dog', 'Australian Terrier', 
    'Austrian Black and Tan Hound', 'Austrian Pinscher', 'Azawakh', 'Bakharwal dog', 'Banjara Hound', 'Barbet', 
    'Basenji', 'Basset Artésien Normand', 'Basset Bleu de Gascogne', 'Basset Fauve de Bretagne', 'Basset Hound', 
    'Bavarian Mountain Hound', 'Beagle', 'Beagle-Harrier', 'Bearded Collie', 'Beauceron', 'Bedlington Terrier', 
    'Belgian Shepherd', 'Bergamasco Sheepdog', 'Berger Picard', 'Bernese Mountain Dog', 'Bichon Frise', 
    'Biewer Terrier', 'Billy', 'Black and Tan Coonhound', 'Black Norwegian Elkhound', 'Black Russian Terrier', 
    'Bleu de Gascogne', 'Bloodhound', 'Blue Lacy', 'Bluetick Coonhound', 'Boerboel', 'Bohemian Shepherd', 
    'Bolognese', 'Border Collie', 'Border Terrier', 'Borzoi', 'Boston Terrier', 'Bouvier des Flandres', 'Boxer', 
    'Boykin Spaniel', 'Bracco Italiano', 'Braque d\'Auvergne', 'Braque du Bourbonnais', 'Braque Francais', 
    'Braque Saint-Germain', 'Briard', 'Briquet Griffon Vendéen', 'Brittany', 'Broholmer', 'Brussels Griffon', 
    'Bucovina Shepherd Dog', 'Bull Arab', 'Bull Terrier', 'Bulldog', 'Bullmastiff', 'Cairn Terrier', 
    'Canaan Dog', 'Canadian Eskimo Dog', 'Cane Corso', 'Cardigan Welsh Corgi', 'Carolina Dog', 'Carpathian Shepherd Dog', 
    'Catahoula Leopard Dog', 'Catalan Sheepdog', 'Caucasian Shepherd Dog', 'Cavalier King Charles Spaniel', 
    'Central Asian Shepherd Dog', 'Cesky Fousek', 'Cesky Terrier', 'Chesapeake Bay Retriever', 'Chien Français Blanc et Noir', 
    'Chien Français Blanc et Orange', 'Chien Français Tricolore', 'Chihuahua', 'Chinese Crested', 'Chinese Imperial Dog', 
    'Chinook', 'Chippiparai', 'Chow Chow', 'Cirneco dell\'Etna', 'Clumber Spaniel', 'Cocker Spaniel', 'Collie',
    'Coton de Tulear', 'Cretan Hound', 'Croatian Sheepdog', 'Curly-Coated Retriever', 'Cursinu', 'Czechoslovakian Wolfdog', 
    'Dachshund', 'Dalmatian', 'Dandie Dinmont Terrier', 'Danish-Swedish Farmdog', 'Doberman Pinscher', 'Dogo Argentino', 
    'Dogue de Bordeaux', 'Drentse Patrijshond', 'Drever', 'Dunker', 'Dutch Shepherd', 'Dutch Smoushond', 'East Siberian Laika', 
    'East-European Shepherd', 'English Cocker Spaniel', 'English Foxhound', 'English Setter', 'English Shepherd', 
    'English Springer Spaniel', 'English Toy Terrier', 'Entlebucher Mountain Dog', 'Estonian Hound', 'Estrela Mountain Dog', 
    'Eurasier', 'Field Spaniel', 'Fila Brasileiro', 'Finnish Hound', 'Finnish Lapphund', 'Finnish Spitz', 'Flat-Coated Retriever', 
    'Fox Terrier', 'French Bulldog', 'French Spaniel', 'Galgo Español', 'Gascon Saintongeois', 'German Hound', 'German Longhaired Pointer', 
    'German Pinscher', 'German Shepherd', 'German Shorthaired Pointer', 'German Spaniel', 'German Spitz', 'German Wirehaired Pointer', 
    'Giant Schnauzer', 'Glen of Imaal Terrier', 'Golden Retriever', 'Gordon Setter', 'Grand Anglo-Français Blanc et Noir', 
    'Grand Anglo-Français Blanc et Orange', 'Grand Anglo-Français Tricolore', 'Grand Basset Griffon Vendéen', 'Grand Bleu de Gascogne', 
    'Grand Griffon Vendéen', 'Great Dane', 'Great Pyrenees', 'Greater Swiss Mountain Dog', 'Greek Harehound', 'Greenland Dog', 
    'Greyhound', 'Griffon Bleu de Gascogne', 'Griffon Fauve de Bretagne', 'Griffon Nivernais', 'Halden Hound', 'Hamiltonstovare', 'Hanover Hound', 'Harrier', 'Havanese', 'Hokkaido', 'Hovawart', 'Hygen Hound', 'Ibizan Hound', 'Icelandic Sheepdog', 'Indian Spitz', 
    'Irish Red and White Setter', 'Irish Setter', 'Irish Terrier', 'Irish Water Spaniel', 'Irish Wolfhound', 'Italian Greyhound', 
    'Jack Russell Terrier', 'Jagdterrier', 'Japanese Chin', 'Japanese Spitz', 'Japanese Terrier', 'Jindo', 'Kai Ken', 'Kangal Shepherd Dog', 
    'Kanni', 'Karelian Bear Dog', 'Karst Shepherd', 'Keeshond', 'Kerry Blue Terrier', 'King Charles Spaniel', 'King Shepherd', 'Kishu', 
    'Komondor', 'Kooikerhondje', 'Koolie', 'Korean Mastiff', 'Kromfohrländer', 'Kuchi', 'Kuvasz', 'Labrador Retriever', 'Lagotto Romagnolo', 
    'Lakeland Terrier', 'Lancashire Heeler', 'Landseer', 'Lapponian Herder', 'Leonberger', 'Lhasa Apso', 'Lithuanian Hound', 'Löwchen', 
    'Lurcher', 'Maltese', 'Manchester Terrier', 'Maremma Sheepdog', 'McNab dog', 'Mexican Hairless Dog', 'Miniature American Shepherd', 
    'Miniature Bull Terrier', 'Miniature Pinscher', 'Miniature Poodle', 'Miniature Schnauzer', 'Mountain Cur', 'Mountain Feist', 
    'Mudhol Hound', 'Mudi', 'Neapolitan Mastiff', 'Newfoundland', 'Norfolk Terrier', 'Norrbottenspets', 'North American Indian Dog', 
    'Norwegian Buhund', 'Norwegian Elkhound', 'Norwegian Lundehund', 'Norwich Terrier', 'Nova Scotia Duck Tolling Retriever', 
    'Olde English Bulldogge', 'Otterhound', 'Pachon Navarro', 'Papillon', 'Parson Russell Terrier', 'Patterdale Terrier', 'Pekingese', 
    'Pembroke Welsh Corgi', 'Perro de Presa Canario', 'Peruvian Inca Orchid', 'Petit Basset Griffon Vendéen', 'Petit Bleu de Gascogne', 
    'Pharaoh Hound', 'Picardy Spaniel', 'Plott Hound', 'Pointer', 'Poitevin', 'Polish Greyhound', 'Polish Hound', 'Polish Lowland Sheepdog', 
    'Polish Tatra Sheepdog', 'Pomeranian', 'Pont-Audemer Spaniel', 'Poodle', 'Porcelaine', 'Portuguese Podengo', 'Portuguese Pointer', 
    'Portuguese Water Dog', 'Posavac Hound', 'Pudelpointer', 'Pug', 'Puli', 'Pumi', 'Pyrenean Mastiff', 'Pyrenean Shepherd', 'Rafeiro do Alentejo', 
    'Rajapalayam', 'Rat Terrier', 'Ratonero Bodeguero Andaluz', 'Redbone Coonhound', 'Rhodesian Ridgeback', 'Rottweiler', 'Rough Collie', 
    'Russian Toy', 'Russian Tsvetnaya Bolonka', 'Russo-European Laika', 'Saarloos Wolfdog', 'Sabueso Español', 'Saint Bernard', 
    'Saint-Usuge Spaniel', 'Saluki', 'Samoyed', 'Sapsali', 'Sarplaninac', 'Schapendoes', 'Schillerstövare', 'Schipperke', 'Schnauzer', 
    'Scottish Deerhound', 'Scottish Terrier', 'Sealyham Terrier', 'Segugio Italiano', 'Serbian Hound', 'Serbian Tricolour Hound', 
    'Shetland Sheepdog', 'Shiba Inu', 'Shih Tzu', 'Shikoku', 'Siberian Husky', 'Silken Windhound', 'Skye Terrier', 'Sloughi', 
    'Slovakian Wirehaired Pointer', 'Slovenský Cuvac', 'Slovenský Kopov', 'Small Münsterländer', 'Smooth Collie', 'Smooth Fox Terrier', 
    'Soft-Coated Wheaten Terrier', 'Spanish Mastiff', 'Spanish Water Dog', 'Spinone Italiano', 'Stabyhoun', 'Staffordshire Bull Terrier', 
    'Standard Poodle', 'Standard Schnauzer', 'Stephens Cur', 'Styrian Coarse-haired Hound', 'Sussex Spaniel', 'Swedish Lapphund', 
    'Swedish Vallhund', 'Swiss Hound', 'Taigan', 'Taiwan Dog', 'Tamaskan Dog', 'Tenterfield Terrier', 'Thai Bangkaew Dog', 
    'Thai Ridgeback', 'Tibetan Mastiff', 'Tibetan Spaniel', 'Tibetan Terrier', 'Tornjak', 'Tosa', 'Toy Fox Terrier', 
    'Toy Manchester Terrier', 'Toy Poodle', 'Transylvanian Hound', 'Treeing Cur', 'Treeing Tennessee Brindle', 'Treeing Walker Coonhound', 
    'Tyrolean Hound', 'Vizsla', 'Volpino Italiano', 'Weimaraner', 'Welsh Springer Spaniel', 'Welsh Terrier', 'West Highland White Terrier', 
    'West Siberian Laika', 'Westphalian Dachsbracke', 'Wetterhoun', 'Whippet', 'White Shepherd', 'Wire Fox Terrier', 'Wirehaired Pointing Griffon', 
    'Wirehaired Vizsla', 'Xoloitzcuintli', 'Yakutian Laika', 'Yorkshire Terrier'
  ].filter((v, i, a) => a.indexOf(v) === i).sort();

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
                        <Input 
                            placeholder="Search for a breed..."
                            value={breedSearch}
                            onChange={(e) => {
                              setBreedSearch(e.target.value);
                              setShowSuggestions(!!e.target.value);
                            }}
                            onBlur={() => {
                              // Delay hiding to allow click on a suggestion
                              setTimeout(() => setShowSuggestions(false), 150);
                            }}
                            onFocus={() => {
                              if (breedSearch) setShowSuggestions(true);
                            }}
                        />
                         {showSuggestions && searchSuggestions.length > 0 && (
                            <Card className="absolute top-full w-[calc(100%-2rem)] left-1/2 -translate-x-1/2 z-10 mt-1 shadow-lg max-h-60 overflow-y-auto">
                                <CardContent className="p-1">
                                    {searchSuggestions.slice(0, 10).map(breed => (
                                        <div
                                            key={breed}
                                            className="p-2 text-sm text-left hover:bg-secondary cursor-pointer rounded-md"
                                            onMouseDown={() => {
                                                setBreedSearch(breed);
                                                setShowSuggestions(false);
                                            }}
                                        >
                                            {breed}
                                        </div>
                                    ))}
                                </CardContent>
                            </Card>
                        )}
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
