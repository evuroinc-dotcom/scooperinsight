
'use client';

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Download } from "lucide-react";

interface UpgradeControlsProps {
  deviceId: string;
  currentPlan: "FREE_PREVIEW" | "INSIGHT_PLUS" | "INSIGHT_PRO";
  features: any;
  petId: string;
}

export function UpgradeControls({ deviceId, currentPlan, features, petId }: UpgradeControlsProps) {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  async function handleUpgrade(plan: "INSIGHT_PLUS" | "INSIGHT_PRO") {
    setLoading(true);
    try {
        // In a real app, you would use the api client:
        // await api.upgradeSubscription(deviceId, plan);
        await new Promise(resolve => setTimeout(resolve, 1000));
        toast({
            title: "Upgrade Successful!",
            description: `You've upgraded to ${plan.replace('_', ' ')}. Refreshing page...`
        });
        // In a real app, you'd refetch dashboard data instead of reloading
        setTimeout(() => window.location.reload(), 1500);
    } catch (err: any) {
        toast({
            variant: "destructive",
            title: "Upgrade Failed",
            description: err.message || "Could not complete upgrade.",
        })
    } finally {
      setLoading(false);
    }
  }

  async function handleDownloadPdf() {
    toast({ title: "Generating PDF...", description: "Your download will begin shortly." });
    try {
        // In a real app, you would use the api client:
        // const buffer = await api.downloadPdfReport(petId, deviceId);
        // const blob = new Blob([buffer], { type: "application/pdf" });
        // const url = URL.createObjectURL(blob);
        // window.open(url, "_blank");
      
      // For demonstration, we'll just alert.
      alert('PDF download would start here for a real backend connection.');

    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Download Failed",
        description: err.message || "Failed to download report.",
      });
    }
  }

  return (
    <Card className="mt-6">
        <CardHeader>
            <CardTitle>Plans & Reports</CardTitle>
            <CardDescription>Manage your subscription plan and access reports.</CardDescription>
        </CardHeader>
        <CardContent>
            {currentPlan === "FREE_PREVIEW" && (
                <div className="flex flex-col sm:flex-row gap-4">
                <Button disabled={loading} onClick={() => handleUpgrade("INSIGHT_PLUS")} className="flex-1">
                    Upgrade to Insight Plus ($9/mo)
                </Button>
                <Button disabled={loading} onClick={() => handleUpgrade("INSIGHT_PRO")} className="flex-1" variant="outline">
                    Upgrade to Insight Pro ($29/mo)
                </Button>
                </div>
            )}

            {currentPlan === "INSIGHT_PLUS" && (
                <div className="flex flex-col sm:flex-row gap-4 items-center">
                <p className="text-sm text-muted-foreground">You’re on <span className="font-semibold text-foreground">Insight Plus</span>.</p>
                <Button disabled={loading} onClick={() => handleUpgrade("INSIGHT_PRO")}>
                    Upgrade to Insight Pro for PDF reports
                </Button>
                </div>
            )}

            {currentPlan === "INSIGHT_PRO" && (
                <div className="flex flex-col sm:flex-row gap-4 items-center">
                <p className="text-sm text-muted-foreground">You’re on the <span className="font-semibold text-foreground">Insight Pro</span> plan.</p>
                {features.pdfReport && (
                    <Button onClick={handleDownloadPdf}>
                        <Download className="mr-2" />
                        Download Health PDF
                    </Button>
                )}
                </div>
            )}
      </CardContent>
    </Card>
  );
}
