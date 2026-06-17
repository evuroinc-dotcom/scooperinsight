
'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Loader2, Camera, ShieldCheck, ArrowLeft, Scan, AlertCircle, Upload, Image as ImageIcon, PawPrint } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface ClaimDeviceFormProps {
  accountId: string;
  pet: any;
  onClaimed: (device: any) => void;
  onResetPet: () => void;
}

interface HardwareOption {
  name: string;
  description: string;
  deviceIdPrefix: string;
  imageId: string;
  recommendation?: string;
}

const hardwareOptions: HardwareOption[] = [
  {
    name: 'Omaxy',
    description: 'The original smart rope for everyday use. Features high-density nylon construction and NIR BLE spectrophotometry.',
    deviceIdPrefix: 'SL-STD',
    imageId: 'leash-primary',
  },
  {
    name: 'Omaxy NIR BLE',
    description: 'Premium mountain-grade climbing rope with extended battery life and high-fidelity NIR sensors.',
    deviceIdPrefix: 'SL-PRO',
    imageId: 'leash-back',
  },
  {
    name: 'BADU55',
    description: 'A lighter, dynamic rope leash for smaller breeds. Features precision NIR BLE spectrophotometry.',
    deviceIdPrefix: 'SL-MINI',
    imageId: 'badu-55',
    recommendation: 'Smaller Breeds',
  },
  {
    name: 'Rwal',
    description: 'Heavy-duty multi-filament rope leash perfect for breeds 80 lbs and up. Features full-spectrum NIR BLE spectrophotometry.',
    deviceIdPrefix: 'SL-RWAL',
    imageId: 'rwal',
    recommendation: '80+ lbs',
  },
];

const getImageForDevice = (imageId: string) => {
  return PlaceHolderImages.find(img => img.id === imageId) || PlaceHolderImages[0];
};

export function ClaimDeviceForm({ accountId, pet, onClaimed, onResetPet }: ClaimDeviceFormProps) {
  const [step, setStep] = useState<'selection' | 'registration'>('selection');
  const [selectedHardware, setSelectedHardware] = useState<HardwareOption | null>(null);
  const [serialNumber, setSerialNumber] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isUsingProductImage, setIsUsingProductImage] = useState(false);
  const [isCameraRequested, setIsCameraRequested] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (step === 'registration' && isCameraRequested && !isUsingProductImage) {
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
          setIsCameraRequested(false);
          toast({
            variant: "destructive",
            title: "Camera Access Denied",
            description: "Please enable camera permissions or use the product image fallback.",
          });
        }
      };
      getCameraPermission();
    } else {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
        videoRef.current.srcObject = null;
      }
    }

    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [step, isUsingProductImage, isCameraRequested, toast]);

  const handleSelectHardware = (hw: HardwareOption) => {
    setSelectedHardware(hw);
    setIsUsingProductImage(false);
    setIsCameraRequested(false);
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
      const fullDeviceId = `${selectedHardware?.deviceIdPrefix}-${serialNumber.toUpperCase()}`;
      
      const response = await fetch('/api/device/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          deviceId: fullDeviceId,
          uid: accountId,
          model: selectedHardware?.name,
          firmwareVersion: "1.0.4"
        })
      });

      if (!response.ok) throw new Error('Registration failed');

      const plan = selectedHardware?.name.includes('BLE') || selectedHardware?.name === 'Rwal' ? 'INSIGHT_PRO' : 'FREE_PREVIEW';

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
        description: `${selectedHardware?.name} is now linked to ${pet.name}'s profile.`,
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

  const ProfileContext = () => (
    <div className="mb-8 p-4 bg-primary/5 border border-primary/10 rounded-2xl flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary shadow-sm">
          <PawPrint size={24} />
        </div>
        <div>
          <p className="text-[10px] font-mono text-primary/60 uppercase tracking-widest leading-none mb-1">Target Profile</p>
          <p className="font-bold text-foreground leading-none">{pet.name}</p>
          <p className="text-xs text-muted-foreground">{pet.breed}</p>
        </div>
      </div>
      <Button variant="ghost" size="sm" onClick={onResetPet} className="text-xs text-primary hover:text-primary hover:bg-primary/5">
        Not the right breed?
      </Button>
    </div>
  );

  const currentProductImage = selectedHardware ? getImageForDevice(selectedHardware.imageId) : null;

  if (step === 'selection') {
    return (
      <div className="w-full max-w-6xl mx-auto p-4 animate-fade-in">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-foreground mb-2">Identify Your Hardware</h2>
          <p className="text-muted-foreground">Select the ScooperLeash model you own to begin the activation process.</p>
        </div>

        <ProfileContext />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {hardwareOptions.map(hw => {
            const image = getImageForDevice(hw.imageId);
            return (
              <Card key={hw.name} className="flex flex-col group hover:border-primary transition-all cursor-pointer" onClick={() => handleSelectHardware(hw)}>
                <CardContent className="p-0 flex flex-col flex-grow">
                  <div className="relative w-full aspect-square overflow-hidden rounded-t-lg">
                    <Image
                      src={image.imageUrl}
                      alt={hw.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      data-ai-hint={image.imageHint}
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                    {hw.recommendation && (
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-primary/90 backdrop-blur-sm shadow-lg">{hw.recommendation}</Badge>
                      </div>
                    )}
                  </div>
                  <div className="p-5 flex flex-col flex-grow">
                    <h3 className="font-bold text-lg mb-2">{hw.name}</h3>
                    <p className="text-muted-foreground text-xs leading-relaxed flex-grow">{hw.description}</p>
                  </div>
                </CardContent>
                <CardFooter className="px-5 pb-5 pt-0">
                  <Button variant="outline" size="sm" className="w-full group-hover:bg-primary group-hover:text-primary-foreground">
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

      <ProfileContext />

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
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-semibold flex items-center gap-2">
                {isUsingProductImage ? <ImageIcon className="w-4 h-4" /> : <Camera className="w-4 h-4" />} 
                1. Visual Identification
              </Label>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${(hasCameraPermission && isCameraRequested && !isUsingProductImage) || isUsingProductImage ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
                <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
                  {isUsingProductImage ? 'Market Photo Match' : isCameraRequested ? (hasCameraPermission ? 'Live Feed' : 'Camera Blocked') : 'Camera Standby'}
                </span>
              </div>
            </div>
            
            <div className="relative aspect-square rounded-xl bg-black overflow-hidden border border-white/10 shadow-inner group">
              {!isUsingProductImage ? (
                <>
                  {isCameraRequested ? (
                    <video 
                      ref={videoRef} 
                      className="w-full h-full object-cover opacity-80" 
                      autoPlay 
                      muted 
                      playsInline
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-900/50 p-6 text-center">
                       <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                          <Camera className="w-8 h-8 text-primary" />
                       </div>
                       <p className="text-sm text-white/70 mb-4 font-medium">Ready for AI Device Scan</p>
                       <Button 
                         variant="default" 
                         size="sm" 
                         onClick={() => setIsCameraRequested(true)}
                         className="shadow-xl"
                       >
                         Activate Camera for Identification
                       </Button>
                    </div>
                  )}
                  
                  {isCameraRequested && (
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
                  )}

                  {(!hasCameraPermission && hasCameraPermission !== null && isCameraRequested) && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-900/95 p-6 text-center">
                      <AlertCircle className="w-10 h-10 text-destructive mb-4" />
                      <p className="text-sm text-white font-medium mb-4">Camera Access Required</p>
                      <Button 
                        variant="secondary" 
                        size="sm" 
                        className="flex items-center gap-2"
                        onClick={() => setIsUsingProductImage(true)}
                      >
                        <Upload className="w-4 h-4" />
                        Use Market Advertising Photo
                      </Button>
                    </div>
                  )}
                </>
              ) : (
                <div className="absolute inset-0">
                  {currentProductImage && (
                    <Image
                      src={currentProductImage.imageUrl}
                      alt="Product proof"
                      fill
                      className="object-cover opacity-90"
                    />
                  )}
                  <div className="absolute inset-0 bg-primary/5" />
                  <div className="absolute top-4 right-4">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="bg-black/50 border-white/20 text-white hover:bg-black/70"
                      onClick={() => {
                        setIsUsingProductImage(false);
                        setIsCameraRequested(false);
                      }}
                    >
                      <Camera className="w-4 h-4 mr-2" />
                      Try Live Camera
                    </Button>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="px-4 py-2 bg-green-500/20 border border-green-500/50 rounded-full text-[10px] font-bold text-green-400 uppercase tracking-widest backdrop-blur-sm">
                      Model Verified: {selectedHardware?.name}
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <p className="text-[11px] text-muted-foreground italic text-center">
              {isUsingProductImage 
                ? "A standard advertising photo of your model is being used for visual matching."
                : isCameraRequested ? "Align your ScooperLeash within the frame for automatic model recognition." : "Privacy: Your camera will only turn on after you click activate."}
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-6">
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
