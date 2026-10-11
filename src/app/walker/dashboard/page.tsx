'use client';

import React, { useState, useEffect } from 'react';
import { ShieldCheck, Zap, Activity, Clock, Loader2, CheckCircle2, AlertTriangle, Layers } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

/**
 * EVURO INC — Professional Walker Operations
 */
export default function WalkerDashboard() {
  const [clusters, setClusters] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [roster, setRoster] = useState<any[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    fetchClusters();
    fetchRoster();
  }, []);

  const fetchClusters = async () => {
    try {
      const res = await fetch('/api/samples/cluster');
      const data = await res.json();
      setClusters(data.clusters || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchRoster = async () => {
    // Mock roster fetch
    setRoster([
      { id: 'dog_1', name: 'Biscuit', breed: 'Golden' },
      { id: 'dog_2', name: 'Luna', breed: 'Husky' },
      { id: 'dog_3', name: 'Max', breed: 'Lab' }
    ]);
  };

  const handleAssignCluster = async (sampleIds: string[], dogId: string) => {
    toast({ title: "Synchronizing Registry...", description: "Updating biometric fingerprints." });
    // In production, call /api/samples/cluster-assign
    setTimeout(() => {
      setClusters(prev => prev.filter(c => !sampleIds.includes(c.samples[0]._id)));
      toast({ title: "Cluster Assigned", description: "Identity registry updated successfully." });
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#060b0d] text-slate-200 font-inter pt-12 pb-32">
      <main className="max-w-4xl mx-auto p-6 space-y-12">
        
        <header className="flex items-center justify-between border-b border-white/5 pb-8">
           <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-emerald-400">Professional Operations</span>
              <h1 className="text-3xl font-syne font-black text-white mt-1">Review Registry</h1>
           </div>
           <div className="flex items-center gap-4">
              <Badge variant="outline" className="border-emerald-500/20 text-emerald-400 py-1.5 px-4 bg-emerald-500/5">
                 <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse mr-2" />
                 Gateway Active
              </Badge>
           </div>
        </header>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
             <Loader2 className="animate-spin text-emerald-400" size={32} />
             <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500">Deconvolving Spectral Packets...</p>
          </div>
        ) : clusters.length === 0 ? (
          <div className="text-center py-20 bg-white/5 rounded-3xl border border-white/5">
             <CheckCircle2 className="mx-auto text-emerald-400/20 mb-4" size={48} />
             <h3 className="text-lg font-bold text-white">Registry Synchronized</h3>
             <p className="text-sm text-slate-500 mt-1">All NIR samples have been attributed to the roster.</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-4">
               <Layers size={18} className="text-amber-500" />
               <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Detected Spectral Clusters ({clusters.length})</h2>
            </div>
            
            {clusters.map((cluster) => (
              <Card key={cluster.id} className="bg-[#0c1417] border-white/5 shadow-2xl overflow-hidden group">
                <CardHeader className="bg-white/5 border-b border-white/5 py-4 flex flex-row items-center justify-between">
                   <div className="flex items-center gap-3">
                      <div className="p-2 bg-amber-500/10 rounded-lg text-amber-500">
                         <Zap size={18} />
                      </div>
                      <div>
                        <CardTitle className="text-sm font-bold text-white">Cluster {cluster.id.slice(-6).toUpperCase()}</CardTitle>
                        <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                           {cluster.samples.length} Samples · Avg Sim: 98.4%
                        </p>
                      </div>
                   </div>
                   <div className="text-right">
                      <span className="text-[10px] font-bold text-slate-600 uppercase block tracking-widest">Recent Event</span>
                      <span className="text-xs font-mono font-bold text-slate-400">07:42 AM</span>
                   </div>
                </CardHeader>
                <CardContent className="p-6">
                   <div className="grid grid-cols-1 md:grid-cols-[1fr_260px] gap-8">
                      <div className="space-y-4">
                         <p className="text-sm text-slate-400 leading-relaxed italic">
                            "A tight spectral group was detected within a 14-minute window. Molecular signatures suggest these samples belong to the same biological profile."
                         </p>
                         <div className="flex gap-2">
                            {cluster.samples.map((s: any, idx: number) => (
                              <div key={idx} className="w-1.5 h-8 bg-emerald-500/20 rounded-full overflow-hidden">
                                 <div className="h-full bg-emerald-400 animate-pulse" style={{ opacity: 0.3 + (idx * 0.2) }} />
                              </div>
                            ))}
                         </div>
                      </div>
                      <div className="space-y-3 pt-2">
                         <span className="text-[9px] font-black uppercase tracking-widest text-slate-500 mb-2 block">Whose is this?</span>
                         <div className="grid grid-cols-1 gap-2">
                            {roster.map(dog => (
                              <Button 
                                key={dog.id}
                                variant="outline" 
                                size="sm" 
                                onClick={() => handleAssignCluster(cluster.samples.map((s:any) => s._id), dog.id)}
                                className="justify-between bg-white/5 border-white/10 hover:bg-emerald-500 hover:text-white hover:border-emerald-500 transition-all font-bold text-[11px] uppercase h-10 px-4 rounded-xl"
                              >
                                {dog.name}
                                <Zap size={12} className="opacity-40" />
                              </Button>
                            ))}
                         </div>
                      </div>
                   </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

      </main>
    </div>
  );
}
