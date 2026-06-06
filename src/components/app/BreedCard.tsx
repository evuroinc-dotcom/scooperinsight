'use client';

import React, { useState } from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import type { ImagePlaceholder } from "@/lib/placeholder-images";
import { useToast } from "@/hooks/use-toast";
import { NamePetModal } from "./NamePetModal";

interface BreedCardProps {
  breed: string;
  image: ImagePlaceholder;
  hardwareModel: string;
  accountId: string;
  onPetCreated: (pet: any) => void;
}

export function BreedCard({ breed, image, hardwareModel, accountId, onPetCreated }: BreedCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleCreatePet = async (name: string, ageYears?: number) => {
    setIsLoading(true);
    try {
      // Mocking API for demo
      await new Promise(resolve => setTimeout(resolve, 500));
      const mockPet = { id: `pet_${Date.now()}`, name, breed, ageYears };

      onPetCreated(mockPet);

      toast({
        title: "Pet Created!",
        description: `${name} the ${breed} has been added.`
      });
      setIsModalOpen(false);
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
      <Card onClick={() => !isLoading && setIsModalOpen(true)} className="cursor-pointer hover:shadow-lg hover:border-primary transition-all group overflow-hidden bg-white/5 border-white/10">
        <CardContent className="p-0 text-center">
          <div className="relative aspect-[1.58/1] overflow-hidden group-hover:scale-105 transition-transform duration-700 bg-black">
              {image ? (
                <Image
                  src={image.imageUrl}
                  alt={breed}
                  fill
                  className="object-cover opacity-80 group-hover:opacity-100"
                  data-ai-hint={image.imageHint}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-zinc-900 text-zinc-500 text-[10px] font-mono">
                  VISUAL_REGISTRY_MISSING
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-3 left-4 text-left">
                <span className="text-[8px] uppercase tracking-widest text-amber-400 font-bold block opacity-60">Compatible Model</span>
                <span className="text-[10px] text-white font-mono font-bold">{hardwareModel.toUpperCase()}</span>
              </div>
          </div>
          <div className="p-4 bg-white/5">
            <h3 className="font-semibold text-foreground text-sm tracking-tight">{breed}</h3>
          </div>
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