
'use client';

import React, { useState } from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import type { ImagePlaceholder } from "@/lib/placeholder-images";
import { api } from "@/api";
import { useToast } from "@/hooks/use-toast";
import { NamePetModal } from "./NamePetModal";

interface BreedCardProps {
  breed: string;
  image: ImagePlaceholder;
  accountId: string;
  onPetCreated: (pet: any) => void;
}

export function BreedCard({ breed, image, accountId, onPetCreated }: BreedCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleCreatePet = async (name: string, ageYears?: number) => {
    setIsLoading(true);
    try {
      // In a real app, you would use the api client:
      // const pet = await api.createPet({ name, breed, ageYears, accountId });
      
      // Mocking API for demo
      await new Promise(resolve => setTimeout(resolve, 500));
      const mockPet = { id: `pet_${Date.now()}`, name, breed, ageYears };

      onPetCreated(mockPet);

      toast({
        title: "Pet Created!",
        description: `${name} the ${breed} has been added.`
      });
      setIsModalOpen(false); // Close modal on success
    } catch (error) {
        console.error("Error creating pet:", error);
        toast({
            variant: "destructive",
            title: "Error creating pet",
            description: "There was an issue saving your pet's profile. Please try again.",
        });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Card onClick={() => !isLoading && setIsModalOpen(true)} className="cursor-pointer hover:shadow-lg hover:border-primary transition-all group">
        <CardContent className="p-4 text-center">
          <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden relative group-hover:scale-105 transition-transform">
              <Image
                  src={image.imageUrl}
                  alt={breed}
                  fill
                  objectFit="cover"
                  data-ai-hint={image.imageHint}
              />
          </div>
          <h3 className="font-semibold text-foreground">{breed}</h3>
        </CardContent>
      </Card>
      
      <NamePetModal 
        breed={breed}
        isOpen={isModalOpen}
        isLoading={isLoading}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreatePet}
      />
    </>
  );
}
