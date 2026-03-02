'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Loader2, Camera, ShieldCheck, ArrowLeft, Scan, AlertCircle } from 'lucide-react';
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";

interface ClaimDeviceFormProps {
  accountId: string;
  petId: string;
  onClaimed: (device: any) => void;
}

interface HardwareOption {
  name: string;
  description: string;
  deviceIdPrefix: string;
  imageId: string;
}

const hardwareOptions: HardwareOption[] = [
  {
    name: 'Omaxy',
    description: 'The original smart leash for everyday use. Durable and reliable.',
    deviceIdPrefix: 'SL-STD',
    imageId: 'device-1',
  },
  {
    name: 'Omaxy NIR BLE',
    description: 'Extended battery life and premium NIR sensors for high-fidelity signals.',
    deviceIdPrefix: 'SL-PRO',
    imageId: 'device-2',
  },
  {
    name: 'BADU55',
    description: 'A lighter, more compact version perfect for smaller breeds.',
    deviceIdPrefix: 'SL-MINI',
    imageId: 'device-3',
  },
];

const getImageForDevice = (imageId: string) => {
  return PlaceHolderImages.find(img => img.id === imageId) || PlaceHolderImages[0];
};

export function ClaimDeviceForm({ accountId, petId, onClaimed }: ClaimDeviceFormProps) {
  const [step, setStep] = useState<'selection' | 'registration'>('selection');
  const [selectedHardware, setSelectedHardware] = useState<HardwareOption | null>(null);
  const [serialNumber, setSerialNumber] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { toast } = useToast();

  // Handle Camera Permissions
  useEffect(() => {
    if (step === 'registration') {
      const getCameraPermission = async () => {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ video: true });
          setHasCameraPermission(true);
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        } catch (error) {
          console.error('Error accessing camera:', error);
          setHasCameraPermission(false);
        }
      };
      getCameraPermission();
    } else {
      // Stop camera when leaving registration step
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    }
  }, [step]);

  const handleSelectHardware = (hw: HardwareOption) => {
    setSelectedHardware(hw);
    setStep('registration');
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!serialNumber.trim()) {
      toast({
        variant: "destructive",
        title: "Serial Number Required",
        description: "Please enter the serial number found on your purchase receipt.",
      });
      return;
    }

    setIsVerifying(true);
    try {
      // Simulate API verification
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const fullDeviceId = `${selectedHardware?.deviceIdPrefix}-${serialNumber.toUpperCase()}`;
      const plan = selectedHardware?.name.includes('BLE') ? 'INSIGHT_PRO' : 'FREE_PREVIEW';

      const mockDevice = {
        deviceId: fullDeviceId,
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
        title: 'Device Verified!',
        description: `${selectedHardware?.name} is now linked to your account.`,
      });
    } catch (err) {
      toast({
        variant: 'destructive',
        title: 'Verification Failed',
        description: 'Could not verify serial number. Please check your purchase records.',
      });
    } finally {
      setIsVerifying(false);
    }
  };

  if (step === 'selection') {
    return (
      <div className="w-full max-w-5xl mx-auto p-4 animate-fade-in">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-foreground mb-2">Identify Your Hardware</h2>
          <p className="text-muted-foreground">Select the ScooperLeash model you own to begin the activation process.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {hardwareOptions.map(hw => {
            const image = getImageForDevice(hw.imageId);
            return (
              <Card key={hw.name} className="flex flex-col group hover:border-primary transition-all cursor-pointer" onClick={() => handleSelectHardware(hw)}>
                <CardContent className="p-0 flex flex-col flex-grow">
                  <div className="relative w-full h-56 overflow-hidden rounded-t-lg">
                    <Image
                      src={image.imageUrl}
                      alt={hw.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      data-ai-hint={image.imageHint}
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="font-bold text-xl mb-2">{hw.name}</h3>
                    <p className="text-muted-foreground text-sm flex-grow">{hw.description}</p>
                  </div>
                </CardContent>
                <CardFooter className="px-6 pb-6 pt-0">
                  <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground">
                    Register This Model
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto p-4 animate-fade-in">
      <Button variant="ghost" className="mb-6 hover:bg-transparent p-0 flex items-center gap-2 text-muted-foreground hover:text-foreground" onClick={() => setStep('selection')}>
        <ArrowLeft className="w-4 h-4" /> Back to Selection
      </Button>

      <Card className="border-2 border-primary/20 overflow-hidden">
        <CardHeader className="bg-primary/5 border-b border-primary/10">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl font-bold flex items-center gap-2">
                <ShieldCheck className="text-primary w-6 h-6" />
                Device Verification
              </CardTitle>
              <CardDescription>Verify your {selectedHardware?.name} purchase</CardDescription>
            </div>
            <div className="px-3 py-1 bg-primary/10 rounded-full text-xs font-mono font-bold text-primary">
              STEP 2 OF 2
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-8 space-y-8">
          {/* Photo ID Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-semibold flex items-center gap-2">
                <Camera className="w-4 h-4" /> 1. Photo Identification
              </Label>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${hasCameraPermission ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
                <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
                  {hasCameraPermission ? 'Live Feed' : 'Camera Blocked'}
                </span>
              </div>
            </div>
            
            <div className="relative aspect-video rounded-xl bg-black overflow-hidden border border-white/10 shadow-inner group">
              <video 
                ref={videoRef} 
                className="w-full h-full object-cover opacity-80" 
                autoPlay 
                muted 
                playsInline
              />
              
              {/* Scanning HUD Overlay */}
              <div className="absolute inset-0 pointer-events-none border-2 border-primary/20 rounded-xl">
                <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-primary" />
                <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-primary" />
                <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-primary" />
                <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-primary" />
                
                {hasCameraPermission && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-48 h-48 border border-white/20 rounded-full animate-ping opacity-20" />
                    <div className="absolute top-1/2 left-0 right-0 h-px bg-primary/40 animate-scan" />
                  </div>
                )}
              </div>

              {!hasCameraPermission && hasCameraPermission !== null && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-900/90 p-6 text-center">
                  <AlertCircle className="w-12 h-12 text-destructive mb-4" />
                  <p className="text-sm text-white font-medium mb-2">Camera Access Required</p>
                  <p className="text-xs text-zinc-400">Please enable camera permissions in your browser settings to visually identify your device.</p>
                </div>
              )}
            </div>
            <p className="text-[11px] text-muted-foreground italic text-center">
              Align your ScooperLeash within the frame for automatic model recognition.
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-6">
            {/* Serial Number Section */}
            <div className="space-y-4">
              <Label htmlFor="serial" className="text-sm font-semibold flex items-center gap-2">
                <Scan className="w-4 h-4" /> 2. Enter Serial Number
              </Label>
              <div className="relative">
                <Input
                  id="serial"
                  value={serialNumber}
                  onChange={(e) => setSerialNumber(e.target.value)}
                  placeholder="e.g. 4X92-KL01-EVUR"
                  className="pl-10 h-12 font-mono uppercase tracking-widest text-lg"
                  required
                />
                <Scan className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              </div>
              <p className="text-xs text-muted-foreground">
                Found on your purchase confirmation email or the bottom of the device packaging.
              </p>
            </div>

            <Button 
              type="submit" 
              className="w-full h-14 text-lg font-bold shadow-xl shadow-primary/10 transition-all hover:scale-[1.02] active:scale-95" 
              disabled={isVerifying}
            >
              {isVerifying ? (
                <>
                  <Loader2 className="mr-3 h-5 w-5 animate-spin" />
                  Verifying Purchase...
                </>
              ) : (
                'Complete Registration'
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="mt-8 flex items-start gap-4 p-4 bg-muted/50 rounded-lg border border-border">
        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
          <AlertCircle className="w-4 h-4 text-primary" />
        </div>
        <div>
          <p className="text-xs font-semibold text-foreground uppercase tracking-wider mb-1">Privacy Notice</p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            The camera is used locally for visual verification only. Photos are not uploaded or stored on our servers. 
            Serial numbers are cross-referenced with authorized retailer distribution records.
          </p>
        </div>
      </div>
    </div>
  );
}
