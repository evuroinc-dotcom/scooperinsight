'use client';

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Download, Mail, MessageSquare, Stethoscope, Printer, ChevronDown, FileText, ShieldCheck } from "lucide-react";
import Link from 'next/link';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ReportStyleSelector, type ReportStyle } from '@/components/report/ReportStyleSelector';

interface UpgradeControlsProps {
  deviceId: string;
  currentPlan: "FREE_PREVIEW" | "INSIGHT_PLUS" | "INSIGHT_PRO";
  features: any;
  petId: string;
}

export function UpgradeControls({ deviceId, currentPlan, features, petId }: UpgradeControlsProps) {
  const [loading, setLoading] = useState(false);
  const [isStyleSelectorOpen, setIsStyleSelectorOpen] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState<ReportStyle | null>(null);
  const { toast } = useToast();

  async function handleUpgrade(plan: "INSIGHT_PLUS" | "INSIGHT_PRO") {
    setLoading(true);
    try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        toast({
            title: "Upgrade Successful!",
            description: `You've upgraded to ${plan.replace('_', ' ')}. Refreshing page...`
        });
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

  const handleShare = (method: string) => {
    toast({
      title: method === 'Printer' ? 'Printer search...' : `Sharing via ${method}`,
      description: `Preparing your ${selectedStyle?.toUpperCase()} health analytics for ${method.toLowerCase()}...`,
    });
    setSelectedStyle(null);
  };

  const handleStyleSelect = (style: ReportStyle) => {
    setSelectedStyle(style);
    setIsStyleSelectorOpen(false);
  };

  return (
    <>
      <Card className="mt-6 border-primary/20 bg-primary/5">
          <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Plans & Reports</CardTitle>
                  <CardDescription>Manage your subscription plan and access reports.</CardDescription>
                </div>
                <Button asChild variant="outline" size="sm" className="bg-white/50 border-primary/10">
                  <Link href="/plans">
                    <ShieldCheck className="mr-2 h-4 w-4 text-primary" />
                    Web3 Arch Specs
                  </Link>
                </Button>
              </div>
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
                      <div className="flex gap-2">
                        {!selectedStyle ? (
                          <Button onClick={() => setIsStyleSelectorOpen(true)}>
                            <FileText className="mr-2 h-4 w-4" />
                            Select Report Style
                          </Button>
                        ) : (
                          <DropdownMenu defaultOpen={true}>
                              <DropdownMenuTrigger asChild>
                                  <Button>
                                      <Download className="mr-2 h-4 w-4" />
                                      Get {selectedStyle} PDF
                                      <ChevronDown className="ml-2 h-4 w-4 opacity-50" />
                                  </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="w-[240px]">
                                  <DropdownMenuItem onClick={() => handleShare('Email')} className="cursor-pointer">
                                      <Mail className="mr-2 h-4 w-4" />
                                      <span>Share to Email</span>
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => handleShare('SMS')} className="cursor-pointer">
                                      <MessageSquare className="mr-2 h-4 w-4" />
                                      <span>Share via SMS</span>
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => handleShare('Vet')} className="cursor-pointer">
                                      <Stethoscope className="mr-2 h-4 w-4" />
                                      <span>Send to Vet</span>
                                  </DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem onClick={() => handleShare('Printer')} className="cursor-pointer">
                                      <Printer className="mr-2 h-4 w-4" />
                                      <span>Print Report</span>
                                  </DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem onClick={() => setSelectedStyle(null)} className="cursor-pointer text-xs text-muted-foreground italic">
                                      <span>Change Style</span>
                                  </DropdownMenuItem>
                              </DropdownMenuContent>
                          </DropdownMenu>
                        )}
                      </div>
                  )}
                  </div>
              )}
        </CardContent>
      </Card>

      <ReportStyleSelector 
        isOpen={isStyleSelectorOpen}
        onClose={() => setIsStyleSelectorOpen(false)}
        onSelect={handleStyleSelect}
      />
    </>
  );
}
