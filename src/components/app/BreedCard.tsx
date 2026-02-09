
'use client';

import React from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import type { ImagePlaceholder } from "@/lib/placeholder-images";

interface BreedCardProps {
  breed: string;
  image: ImagePlaceholder;
  accountId: string;
  onPetCreated: (pet: any) => void;
}

export function BreedCard({ breed, image, accountId, onPetCreated }: BreedCardProps) {
  async function handleClick() {
    try {
        const name = prompt(`Name your ${breed}`);
        if (!name) return;
        const ageYearsStr = prompt("How old (years)?");
        const ageYears = ageYearsStr ? parseInt(ageYearsStr, 10) : undefined;

        // In a real app, you would use the api client:
        // const pet = await api.createPet({ name, breed, ageYears, accountId });
        
        // Mocking API for demo
        await new Promise(resolve => setTimeout(resolve, 500));
        const mockPet = { id: `pet_${Date.now()}`, name, breed, ageYears };
        onPetCreated(mockPet);
    } catch (error) {
        alert(`Error creating pet: ${error}`);
    }
  }

  return (
    <Card onClick={handleClick} className="cursor-pointer hover:shadow-lg hover:border-primary transition-all group">
      <CardContent className="p-4 text-center">
        <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden relative group-hover:scale-105 transition-transform">
            <Image
                src={image.imageUrl}
                alt={breed}
                layout="fill"
                objectFit="cover"
                data-ai-hint={image.imageHint}
            />
        </div>
        <h3 className="font-semibold text-foreground">{breed}</h3>
      </CardContent>
    </Card>
  );
}
