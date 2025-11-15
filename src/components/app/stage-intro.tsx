
'use client';

import { BatteryFull, Cloud, TrendingUp, ChevronsUpDown, Mail, Calendar as CalendarIcon, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Textarea } from '@/components/ui/textarea';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Image from 'next/image';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';

type StageIntroProps = {
  nextStage: () => void;
};

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
);

const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 12a4 4 0 1 0 4 4V8a8 8 0 1 1-8-8" />
    </svg>
);


export default function StageIntro({ nextStage }: StageIntroProps) {
  const [date, setDate] = useState<Date>();
  const popularBreeds = [
    'Labrador Retriever', 'French Bulldog', 'Golden Retriever', 'German Shepherd', 
    'Poodle', 'Bulldog', 'Beagle', 'Rottweiler', 'Dachshund', 'Corgi', 'Australian Shepherd', 'Boxer'
  ];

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
  ].filter((v, i, a) => a.indexOf(v) === i).sort(); // Unique and sorted

  return (
    <div className="text-center py-12 animate-fade-in">
      <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-primary to-success rounded-full flex items-center justify-center shadow-lg">
        <svg
          width="48"
          height="48"
          viewBox="0 0 250 80"
          className="text-primary-foreground"
          fill="currentColor"
        >
          <text
            x="10"
            y="55"
            fontFamily="serif"
            fontSize="35"
            fontWeight="bold"
            letterSpacing="1"
          >
            <tspan>E</tspan>
            <tspan>V</tspan>
            <tspan>U</tspan>
            <tspan>R</tspan>
            <tspan>O</tspan>
          </text>
          <line
            x1="10"
            y1="65"
            x2="140"
            y2="65"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
      </div>
      <h2 className="text-4xl font-extrabold text-foreground mb-4 font-headline tracking-tight">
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
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto">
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
        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mx-auto mb-3">
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-semibold text-foreground mb-1">Vet Data Import</h3>
            <p className="text-sm text-muted-foreground">Share insights easily</p>
          </CardContent>
        </Card>
      </div>

       <div className="max-w-4xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle className="text-center text-2xl font-bold text-foreground">Pet Parent Profile</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="w-48 h-48 mx-auto rounded-lg overflow-hidden relative">
              <Image src="https://picsum.photos/seed/1/200/200" alt="Max's Profile Picture" layout="fill" objectFit="cover" data-ai-hint="golden retriever" />
            </div>
            <div className="text-center mt-4">
              <p className="text-lg font-semibold text-foreground">John D.</p>
              <p className="text-sm text-muted-foreground">San Francisco, CA</p>
              <Badge variant="outline" className="mt-2">Golden Retriever</Badge>
            </div>
          </CardContent>
        </Card>

        <div className="md:col-span-2 space-y-6">
          <Card>
              <CardHeader>
                  <CardTitle className="text-center text-2xl font-bold text-foreground">Pet Parent/ bud</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                  <Button className="w-full" variant="outline"><FacebookIcon className="mr-2" />Login with Facebook</Button>
                  <Button className="w-full" variant="outline"><TikTokIcon className="mr-2" />Login with TikTok</Button>
                  <Button className="w-full" variant="outline"><Mail className="mr-2" />Login with Gmail</Button>
              </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-center text-2xl font-bold text-foreground">Post a Job</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Textarea placeholder="Describe the job... e.g., 'Need someone to walk Max twice a day.'" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full justify-start text-left font-normal col-span-2",
                        !date && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {date ? format(date, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>

                <Select>
                  <SelectTrigger className="w-full">
                    <Clock className="mr-2 h-4 w-4" />
                    <SelectValue placeholder="Select time" />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, '0')}:00`).map(time => (
                      <SelectItem key={time} value={time}>{time}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button className="w-full bg-primary hover:bg-primary/90">Post Job</Button>
            </CardContent>
          </Card>
        </div>
      </div>

       <div className="max-w-4xl mx-auto mt-16">
        <Card>
          <CardHeader>
            <CardTitle className="text-center text-2xl font-bold text-foreground">EVURODOG Breeds</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 text-muted-foreground">
              {popularBreeds.map(breed => <li key={breed} className="text-center p-2 rounded-md hover:bg-secondary transition-colors">{breed}</li>)}
            </ul>
            <div className="mt-6 flex justify-center">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="w-full md:w-auto">
                    View All {allBreeds.length} Breeds
                    <ChevronsUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-64">
                  <ScrollArea className="h-72">
                    <DropdownMenuGroup>
                      {allBreeds.map(breed => (
                        <DropdownMenuItem key={breed}>{breed}</DropdownMenuItem>
                      ))}
                    </DropdownMenuGroup>
                  </ScrollArea>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </CardContent>
        </Card>
      </div>

    </div>
  );
}

    