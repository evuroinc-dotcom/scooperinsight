'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Globe, Shield, Zap, Terminal, Activity, Database, Cpu, ChevronRight, LayoutGrid } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const LOGO_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9843037033-ce692.firebasestorage.app/o/Screenshot_20251002-162912.png?alt=media&token=e5c5b276-dca3-41df-9cb4-8a28bbd427e2";

const MOCK_TRAFFIC = Array.from({ length: 24 }, (_, i) => ({
  time: `${i}:00`,
  requests: Math.floor(Math.random() * 500) + 200,
  latency: Math.floor(Math.random() * 15) + 5,
}));

const BrandingBlock = ({ className }: { className?: string }) => (
  <div className={cn("flex flex-col items-center", className)}>
    <div className="relative w-16 h-16 aspect-square overflow-hidden rounded-md border border-white/10 shadow-lg">
      <Image src={LOGO_URL} alt="ScooperLeash Logo" fill className="object-cover" />
    </div>
    <div className="flex flex-col items-center relative h-[60px] justify-start">
      <span className="text-[10px] uppercase tracking-[0.2em] text-orange-500 font-bold mt-[12px] z-10">
        Daily Wellness Index
      </span>
      <span className="text-[8px] uppercase tracking-[0.3em] text-[#39FF14] font-mono absolute top-[40px] whitespace-nowrap">
        Design by Maximuseneca
      </span>
    </div>
  </div>
);

export default function EdgeGatewayPage() {
  const [logs, setLogs] = useState<{ id: string; event: string; status: string; time: string }[]>([]);

  useEffect(() => {
    const events = [
      "NIR_PACKET_INGEST", "KV_BREED_FETCH", "AUTH_TOKEN_VERIFY", "PDF_GEN_TRIGGER", "LEDGER_HASH_ANCHOR"
    ];
    
    const interval = setInterval(() => {
      const newLog = {
        id: Math.random().toString(36).substr(2, 9).toUpperCase(),
        event: events[Math.floor(Math.random() * events.length)],
        status: "200 OK",
        time: new Date().toLocaleTimeString(),
      };
      setLogs(prev => [newLog, ...prev].slice(0, 8));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-slate-200 font-inter relative overflow-x-hidden">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Mono:wght@400;500&display=swap');
        .font-syne { font-family: 'Syne', sans-serif; }
        .font-mono-tech { font-family: 'DM Mono', monospace; }
        
        .edge-glow::before {
          content: '';
          position: fixed; inset: 0;
          background: 
            radial-gradient(circle at 80% 20%, rgba(249, 115, 22, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 20% 80%, rgba(56, 189, 248, 0.05) 0%, transparent 50%);
          pointer-events: none;
        }
      `}</style>

      <div className="edge-glow" />

      {/* TOP NAVIGATION */}
      <nav className="sticky top-0 z-[100] bg-[#0a0a0b]/80 backdrop-blur-xl border-b border-white/5 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-slate-400 hover:text-white transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-widest text-orange-500">Global Edge Gateway</span>
            <span className="text-sm font-syne font-bold">scooperleash.com</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[9px] font-bold text-green-500 uppercase tracking-tighter">Network Operational</span>
          </div>
          <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white">
            <LayoutGrid size={20} />
          </Button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-6 space-y-6">
        
        {/* TOP METRICS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Edge Requests', val: '1.2M', sub: 'Last 24h', icon: Zap, color: 'text-orange-500' },
            { label: 'Avg Latency', val: '8.4ms', sub: 'Global Average', icon: Activity, color: 'text-sky-500' },
            { label: 'WAF Blocked', val: '142', sub: 'Threats Neutralized', icon: Shield, color: 'text-rose-500' },
            { label: 'Data Egress', val: '4.2GB', sub: 'Spectral Packets', icon: Globe, color: 'text-emerald-500' },
          ].map((stat, i) => (
            <Card key={i} className="bg-[#111114] border-white/5">
              <CardContent className="p-5">
                <div className="flex justify-between items-start mb-4">
                  <div className={cn("p-2 rounded-lg bg-white/5", stat.color)}>
                    <stat.icon size={18} />
                  </div>
                  <span className="text-[10px] font-mono-tech text-slate-500">V4.0.2</span>
                </div>
                <div className="text-2xl font-bold text-white mb-1">{stat.val}</div>
                <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* TRAFFIC GRAPH */}
          <Card className="lg:col-span-2 bg-[#111114] border-white/5 overflow-hidden">
            <CardHeader className="border-b border-white/5 py-4">
              <CardTitle className="text-xs uppercase tracking-[0.2em] text-slate-500 flex items-center gap-2">
                <Activity size={14} className="text-orange-500" />
                Edge Ingestion Performance (ms)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={MOCK_TRAFFIC}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                    <XAxis dataKey="time" stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ background: '#0a0a0b', border: '1px solid #ffffff10', fontSize: '10px' }}
                      itemStyle={{ color: '#f97316' }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="latency" 
                      stroke="#f97316" 
                      strokeWidth={2} 
                      dot={false} 
                      animationDuration={2000}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* REAL-TIME LOGS */}
          <Card className="bg-[#111114] border-white/5 flex flex-col">
            <CardHeader className="border-b border-white/5 py-4">
              <CardTitle className="text-xs uppercase tracking-[0.2em] text-slate-500 flex items-center gap-2">
                <Terminal size={14} className="text-sky-500" />
                Live Worker Runtime
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 flex-grow">
              <div className="p-4 space-y-4 font-mono-tech text-[10px]">
                {logs.map((log) => (
                  <div key={log.id} className="flex items-start gap-3 border-b border-white/5 pb-3 last:border-0 group">
                    <div className="text-orange-500/40">{log.time}</div>
                    <div className="flex-1">
                      <div className="text-sky-400 group-hover:text-sky-300 transition-colors">{log.event}</div>
                      <div className="text-slate-600 mt-0.5">ID: {log.id}</div>
                    </div>
                    <div className="text-emerald-500">{log.status}</div>
                  </div>
                ))}
              </div>
            </CardContent>
            <div className="p-4 border-t border-white/5">
              <Button variant="ghost" size="sm" className="w-full text-[10px] text-slate-500 hover:text-white uppercase tracking-widest">
                View Full Logs →
              </Button>
            </div>
          </Card>
        </div>

        {/* CLOUDFLARE API INTEGRATION SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-20">
          <Card className="bg-gradient-to-br from-[#111114] to-[#1a1a1f] border-orange-500/20 shadow-2xl">
            <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center border border-orange-500/20">
                  <Database size={24} className="text-orange-500" />
                </div>
                <div>
                  <h3 className="text-lg font-syne font-bold text-white">Edge KV Storage</h3>
                  <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Breed Profile Registry</p>
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { k: 'namespace', v: 'SCOOPERLEASH_BREEDS_PROD' },
                  { k: 'keys', v: '214 Active Breeds' },
                  { k: 'last_sync', v: '06.05.2026 04:02:11' },
                ].map((row, i) => (
                  <div key={i} className="flex justify-between items-center p-3 bg-black/20 rounded-lg border border-white/5">
                    <span className="text-[10px] font-mono-tech text-slate-500 uppercase">{row.k}</span>
                    <span className="text-[10px] font-mono-tech text-orange-500">{row.v}</span>
                  </div>
                ))}
              </div>
              <Button className="w-full mt-6 bg-orange-600 hover:bg-orange-700 text-white font-bold h-12 rounded-xl border-none">
                Purge Edge Cache
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-[#111114] to-[#1a1a1f] border-sky-500/20 shadow-2xl">
            <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-sky-500/10 flex items-center justify-center border border-sky-500/20">
                  <Cpu size={24} className="text-sky-500" />
                </div>
                <div>
                  <h3 className="text-lg font-syne font-bold text-white">Worker Ingestion</h3>
                  <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">NIR Packet Runtime</p>
                </div>
              </div>
              <div className="p-4 bg-black/40 rounded-xl border border-white/5 font-mono-tech text-[11px] space-y-2">
                <p className="text-sky-400"># Cloudflare Worker Deployment</p>
                <p className="text-slate-500">export default {'{'}</p>
                <p className="pl-4 text-slate-300">async fetch(request, env) {'{'}</p>
                <p className="pl-8 text-slate-300">const packet = await request.json();</p>
                <p className="pl-8 text-emerald-400">return processSpectralPacket(packet);</p>
                <p className="pl-4 text-slate-300">{'}'}</p>
                <p className="text-slate-500">{'}'}</p>
              </div>
              <div className="flex gap-3 mt-6">
                <Button variant="outline" className="flex-1 rounded-xl border-white/10 hover:bg-white/5 text-slate-400">Edit Worker</Button>
                <Button variant="outline" className="flex-1 rounded-xl border-white/10 hover:bg-white/5 text-slate-400">Rollback</Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col items-center">
          <BrandingBlock className="opacity-30" />
          <p className="mt-8 text-[9px] font-mono-tech text-slate-600 uppercase tracking-[0.4em]">
            Technical Operations Layer — scooperleash.com
          </p>
        </div>

      </main>
    </div>
  );
}
