'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PawPrint, Check, HelpCircle, UserCheck } from 'lucide-react';
import { useFirebase } from '@/firebase/provider';
import { confirmAttribution } from '@/app/actions/attribution-actions';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface AttributionCardProps {
  scan: any;
  pets: any[];
  onConfirmed: () => void;
}

export function AttributionCard({ scan, pets, onConfirmed }: AttributionCardProps) {
  const { user } = useFirebase();
  const { toast } = useToast();
  const [loading, setLoading] = React.useState<string | null>(null);

  const handleConfirm = async (dogId: string) => {
    if (!user) return;
    setLoading(dogId);
    const res = await confirmAttribution(user.uid, scan.id, dogId, 'user');
    if (res.success) {
      toast({ title: "Identity Confirmed", description: "Biometric registry updated." });
      onConfirmed();
    } else {
      toast({ variant: "destructive", title: "Update Failed", description: res.error });
    }
    setLoading(null);
  };

  const status = scan.attribution?.status || 'unassigned';
  const suggestedId = scan.attribution?.candidates?.[0]?.dogId;
  const confidence = scan.attribution?.confidence || 0;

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
               Scan Registry: {scan.id.slice(-8).toUpperCase()} · {(confidence * 100).toFixed(0)}% Confidence
             </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
           {pets.map(pet => {
             const isSuggested = pet.id === suggestedId;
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
                 <span className="text-xs font-black uppercase tracking-tight leading-none">{pet.name}</span>
                 {isSuggested && (
                   <span className="text-[8px] font-bold uppercase tracking-widest opacity-80">Likely Match</span>
                 )}
               </Button>
             );
           })}
        </div>

        <div className="pt-2">
           <p className="text-[9px] text-amber-800/60 italic leading-relaxed text-center">
             Verification updates the spectral fingerprint to improve future autonomous recognition.
           </p>
        </div>
      </CardContent>
    </Card>
  );
}
