'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Loader2 } from 'lucide-react';

interface ClaimDeviceFormProps {
  accountId: string;
  petId: string;
  onClaimed: (device: any) => void;
}

const hardwareOptions = [
  {
    name: 'ScooperLeash Standard',
    description: 'The original smart leash for everyday use. Durable and reliable.',
    deviceId: 'SL-TEST-001',
    imageId: 'device-1',
  },
  {
    name: 'ScooperLeash Pro',
    description: 'Extended battery life and premium materials for the serious pet owner.',
    deviceId: 'SL-TEST-PRO',
    imageId: 'device-2',
  },
  {
    name: 'ScooperLeash Mini',
    description: 'A lighter, more compact version perfect for smaller breeds.',
    deviceId: 'SL-TEST-MINI',
    imageId: 'device-3',
  },
];

const getImageForDevice = (imageId: string) => {
  return PlaceHolderImages.find(img => img.id === imageId) || PlaceHolderImages[0];
};

export function ClaimDeviceForm({ accountId, petId, onClaimed }: ClaimDeviceFormProps) {
  const [loadingDeviceId, setLoadingDeviceId] = useState<string | null>(null);
  const { toast } = useToast();

  async function handleClaimDevice(deviceId: string) {
    setLoadingDeviceId(deviceId);
    try {
      // In a real app, you would use the api client:
      // const device = await api.claimDevice({ deviceId, accountId, petId });

      // Mocking API for demo
      await new Promise(resolve => setTimeout(resolve, 1000));
      const plan = deviceId.toUpperCase().includes('PRO') ? 'INSIGHT_PRO' : 'FREE_PREVIEW';

      const mockDevice = {
        deviceId: deviceId,
        status: 'CLAIMED',
        plan: plan,
        features: {
          hydrationTile: true,
          nutritionTile: true,
          fatigueTile: true,
          graphs: plan === 'INSIGHT_PRO',
          aiInsights: plan === 'INSIGHT_PRO',
          pdfReport: plan === 'INSIGHT_PRO',
        },
      };
      onClaimed(mockDevice);
      toast({
        title: 'Device Claimed!',
        description: `Device ${deviceId} has been registered.`,
      });
    } catch (err: any) {
      const errorMessage = 'Failed to claim device';
      toast({
        variant: 'destructive',
        title: 'Claim Failed',
        description: errorMessage,
      });
    } finally {
      setLoadingDeviceId(null);
    }
  }

  return (
    <div className="w-full max-w-4xl">
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Select Your ScooperLeash</CardTitle>
          <CardDescription>Choose the hardware you purchased to activate it.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {hardwareOptions.map(device => {
              const image = getImageForDevice(device.imageId);
              const isLoading = loadingDeviceId === device.deviceId;
              return (
                <Card key={device.deviceId} className="flex flex-col">
                  <CardContent className="p-4 flex flex-col flex-grow">
                    <div className="relative w-full h-48 mb-4 rounded-md overflow-hidden">
                      <Image
                        src={image.imageUrl}
                        alt={device.name}
                        fill
                        objectFit="cover"
                        data-ai-hint={image.imageHint}
                      />
                    </div>
                    <h3 className="font-semibold text-lg">{device.name}</h3>
                    <p className="text-muted-foreground text-sm mb-4 flex-grow">{device.description}</p>
                    <Button onClick={() => handleClaimDevice(device.deviceId)} disabled={!!loadingDeviceId} className="w-full">
                      {isLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Activating...
                        </>
                      ) : (
                        'Select This Device'
                      )}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
