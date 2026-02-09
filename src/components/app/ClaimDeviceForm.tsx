
'use client';

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

interface ClaimDeviceFormProps {
  accountId: string;
  petId: string;
  onClaimed: (device: any) => void;
}

export function ClaimDeviceForm({ accountId, petId, onClaimed }: ClaimDeviceFormProps) {
  const [deviceId, setDeviceId] = useState("SL-TEST-001");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      // In a real app, you would use the api client:
      // const device = await api.claimDevice({ deviceId, accountId, petId });

      // Mocking API for demo
      await new Promise(resolve => setTimeout(resolve, 1000));
      const mockDevice = {
          deviceId: deviceId,
          status: "CLAIMED",
          subscription: {
            plan: "FREE_PREVIEW",
            features: {
              hydrationTile: true,
              nutritionTile: true,
              fatigueTile: true,
              graphs: false,
              aiInsights: false,
              pdfReport: false
            }
          }
        };
      onClaimed(mockDevice);
      toast({
        title: "Device Claimed!",
        description: `Device ${deviceId} has been registered.`,
      });
    } catch (err: any) {
        const errorMessage = err.message || "Failed to claim device";
        setError(errorMessage);
        toast({
            variant: "destructive",
            title: "Claim Failed",
            description: errorMessage,
        });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto">
        <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold">Activate Your ScooperLeash</CardTitle>
            <CardDescription>Enter the device ID found on your device.</CardDescription>
        </CardHeader>
        <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="deviceId">Device ID</Label>
                    <Input
                        id="deviceId"
                        type="text"
                        placeholder="Device ID (e.g., SL-XXXX)"
                        value={deviceId}
                        onChange={e => setDeviceId(e.target.value)}
                        required
                    />
                </div>
                {error && <p className="text-sm text-destructive">{error}</p>}
                <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? "Claiming..." : "Register Device"}
                </Button>
            </form>
        </CardContent>
    </Card>
  );
}
