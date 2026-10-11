'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PawPrint, HelpCircle, UserCheck, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface AttributionCardProps {
  sampleId: string;
  householdId: string;
  attribution: {
    status: string;
    confidence: number;
    candidates: Array<{ dogId: string; probability: number }>;
  };
  pets: Array<{ id: string; name: string }>;
  onConfirmed: () => void;
}

export function AttributionCard({ sampleId, householdId, attribution, pets, onConfirmed }: AttributionCardProps) {
  const { toast } = useToast();
  const [loading, setLoading] = React.useState<string | null>(null);

  const handleConfirm = async (dogId: string) => {
    setLoading(dogId);
    try {
      const res = await fetch(`/api/samples/${sampleId}/confirm`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dogId, householdId })
      });
      
      if (res.ok) {
        toast({ title: "Identity Confirmed", description: "Biometric registry updated." });
        onConfirmed();
      } else {
        toast({ variant: "destructive", title: "Update Failed" });
      }
    } catch (err) {
      toast({ variant: "destructive", title: "Network Error" });
    } finally {
      setLoading(null);
    }
  };

  const status = attribution?.status || 'unassigned';
  const suggestedId = attribution?.candidates?.[0]?.dogId;
  const confidence = attribution?.confidence || 0;

  return (
    <Card className="border-amber-200 bg-amber-50/30 overflow-hidden shadow-xl animate-in fade-in zoom-in-95">
      <CardHeader className="bg-amber-500/10 border-b border-amber-200 py-3">
        <CardTitle className="text-xs font-black uppercase tracking-[0.2em] text-amber-700 flex items-center gap-2">
          {status === 'suggested' ? <UserCheck size={14} /> : <HelpCircle size={14} />}
          Identity Verification Required
        </CardTitle>
      </CardHeader>
      <CardContent className="p-5 space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white border border-amber-200 flex items-center justify-center text-amber-600 shadow-inner">
             <PawPrint size={24} />
          </div>
          <div className="flex-1">
             <p className="text-sm font-bold text-slate-900">Which dog does this scan belong to?</p>
             <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">
               Scan Registry: {sampleId.slice(-8).toUpperCase()} · {(confidence * 100).toFixed(0)}% Confidence
             </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
           {pets.map(pet => {
             const isSuggested = pet.id === suggestedId;
             const isLocalLoading = loading === pet.id;
             return (
               <Button
                 key={pet.id}
                 variant={isSuggested ? "default" : "outline"}
                 onClick={() => handleConfirm(pet.id)}
                 disabled={!!loading}
                 className={cn(
                   "h-14 rounded-xl flex flex-col items-center justify-center gap-1 group transition-all",
                   isSuggested ? "bg-amber-600 hover:bg-amber-700" : "border-amber-200 hover:bg-amber-50"
                 )}
               >
                 {isLocalLoading ? (
                   <Loader2 size={16} className="animate-spin" />
                 ) : (
                   <>
                    <span className="text-xs font-black uppercase tracking-tight leading-none">{pet.name}</span>
                    {isSuggested && (
                      <span className="text-[8px] font-bold uppercase tracking-widest opacity-80">Likely Match</span>
                    )}
                   </>
                 )}
               </Button>
             );
           })}
        </div>
      </CardContent>
    </Card>
  );
}
