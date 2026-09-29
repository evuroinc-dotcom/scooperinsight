'use client';

import React, { useState, useEffect } from 'react';
import { Globe, Shield, Zap, Terminal, Activity, Cpu, Binary, MapPin, Network } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

/**
 * ScooperInsight ® — Evuro™ NIR Technical Gateway
 * High-fidelity hardware telemetry reflecting 128-band spectral deconvolution
 * and global IoT geographical unit tracking.
 */
export default function EdgeGatewayPage() {
  const [logs, setLogs] = useState<{ id: string; event: string; status: string; time: string }[]>([]);
  const [trafficData, setTrafficData] = useState<{ time: string; stability: number; jitter: number }[]>([]);
  const [activeNodes] = useState(50); // Locked at 50 as requested

  const geoSignals = [
    { region: "North America (US-East)", units: 22, latency: "14ms", signal: "Strong" },
    { region: "Europe (EU-Central)", units: 14, latency: "28ms", signal: "Optimal" },
    { region: "Asia Pacific (APAC-S)", units: 9, latency: "42ms", signal: "Stable" },
    { region: "South America (SA-East)", units: 5, latency: "56ms", signal: "Active" },
  ];

  useEffect(() => {
    // Initialize mock stability data to prevent hydration mismatch
    const data = Array.from({ length: 24 }, (_, i) => ({
      time: `${i}:00`,
      stability: 98 + Math.random() * 1.5,
      jitter: Math.floor(Math.random() * 5) + 2,
    }));
    setTrafficData(data);

    const events = [
      "NODE_SYNC_COMPLETE", 
      "SWARM_CAL_ACTIVE", 
      "NIR_STABILIZE_GATEWAY", 
      "ESP32_DECONVOLUTION", 
      "AES_256_HANDSHAKE", 
      "GEO_IOT_PING_RCV",
      "CRC_NODE_VALIDATED"
    ];
    
    const interval = setInterval(() => {
      const nodeIndex = Math.floor(Math.random() * 50) + 1;
      const newLog = {
        id: `MAXY-${nodeIndex.toString().padStart(3, '0')}`,
        event: events[Math.floor(Math.random() * events.length)],
        status: "OK",
        time: new Date().toLocaleTimeString(),
      };
      setLogs(prev => [newLog, ...prev].slice(0, 10));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#060b0d] text-slate-200 font-inter relative overflow-x-hidden pt-12">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Mono:wght@400;500&display=swap');
        .font-syne { font-family: 'Syne', sans-serif; }
        .font-mono-tech { font-family: 'DM Mono', monospace; }
        .evuro-glow {
          background: radial-gradient(circle at 50% -20%, rgba(0, 229, 200, 0.08) 0%, transparent 70%);
        }
        .node-pulse {
          animation: node-pulse 2s infinite;
        }
        @keyframes node-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.1); }
        }
      `}</style>

      <div className="fixed inset-0 evuro-glow pointer-events-none" />

      <main className="max-w-7xl mx-auto p-6 space-y-6 pt-10 relative z-10">
        <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-6">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-cyan-400">Evuro™ Proprietary Architecture</span>
            <h1 className="text-2xl font-syne font-extrabold text-white">NIR Technical Gateway</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full">
               <Network size={12} className="text-amber-500" />
               <span className="text-[9px] font-bold text-amber-500 uppercase tracking-widest">{activeNodes} NODES ACTIVE</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 node-pulse shadow-[0_0_8px_#22d3ee]" />
              <span className="text-[9px] font-bold text-cyan-400 uppercase tracking-widest">Protocol V4.2</span>
            </div>
          </div>
        </div>

        {/* TOP LEVEL HARDWARE STATS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Active ScooperLeashes', val: activeNodes.toString(), icon: Network, color: 'text-amber-500' },
            { label: 'Global Packet Integrity', val: '99.99%', icon: Shield, color: 'text-cyan-400' },
            { label: 'Avg Deconvolution', val: '3.8ms', icon: Binary, color: 'text-emerald-500' },
            { label: 'IoT Signal Range', val: 'Global', icon: Globe, color: 'text-blue-500' },
          ].map((stat, i) => (
            <Card key={i} className="bg-[#0c1417] border-white/5 shadow-2xl">
              <CardContent className="p-5">
                <div className="flex justify-between items-start mb-4">
                  <div className={cn("p-2 rounded-lg bg-white/5", stat.color)}>
                    <stat.icon size={18} />
                  </div>
                </div>
                <div className="text-2xl font-bold text-white mb-1 font-mono-tech">{stat.val}</div>
                <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* IOT GEOGRAPHICAL SIGNALS */}
          <Card className="lg:col-span-1 bg-[#0c1417] border-white/5 overflow-hidden shadow-2xl">
            <CardHeader className="border-b border-white/5 py-4">
              <CardTitle className="text-xs uppercase tracking-[0.2em] text-slate-500 flex items-center gap-2">
                <MapPin size={14} className="text-emerald-500" />
                IoT Geographical Signals
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                {geoSignals.map((sig, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
                       <span className="text-slate-400">{sig.region}</span>
                       <span className="text-emerald-400">{sig.units} Units</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                       <div 
                         className="h-full bg-emerald-500/40" 
                         style={{ width: `${(sig.units / activeNodes) * 100}%` }} 
                       />
                    </div>
                    <div className="flex justify-between text-[8px] font-mono text-slate-600 uppercase">
                       <span>Lat: {sig.latency}</span>
                       <span>Status: {sig.signal}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-white/5 text-center">
                 <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/5 border border-emerald-500/10 rounded-lg">
                    <span className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest">Total Global Deployment: {activeNodes}</span>
                 </div>
              </div>
            </CardContent>
          </Card>

          {/* SPECTRAL STABILITY CHART */}
          <Card className="lg:col-span-2 bg-[#0c1417] border-white/5 overflow-hidden shadow-2xl">
            <CardHeader className="border-b border-white/5 py-4">
              <CardTitle className="text-xs uppercase tracking-[0.2em] text-slate-500 flex items-center gap-2">
                <Activity size={14} className="text-cyan-400" />
                Swarm Spectral Stability (%)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trafficData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                    <XAxis dataKey="time" stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#475569" fontSize={10} tickLine={false} axisLine={false} domain={[97, 100]} />
                    <Tooltip 
                      contentStyle={{ background: '#0a1012', border: '1px solid #ffffff10', fontSize: '10px' }}
                      itemStyle={{ color: '#22d3ee' }}
                    />
                    <Line type="monotone" dataKey="stability" stroke="#22d3ee" strokeWidth={2} dot={false} isAnimationActive={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 flex justify-between text-[8px] font-mono text-slate-600 uppercase tracking-[0.2em]">
                 <span>AGGREGATED STABILITY ACROSS {activeNodes} NODES</span>
                 <span>SYNC_REF: 0x92FB...</span>
              </div>
            </CardContent>
          </Card>

          {/* HARDWARE FIRMWARE LOGS */}
          <Card className="lg:col-span-3 bg-[#0c1417] border-white/5 flex flex-col shadow-2xl">
            <CardHeader className="border-b border-white/5 py-4">
              <CardTitle className="text-xs uppercase tracking-[0.2em] text-slate-500 flex items-center justify-between">
                <div className="flex items-center gap-2">
                   <Terminal size={14} className="text-amber-500" />
                   Hardware Swarm Firmware Logic
                </div>
                <span className="text-[9px] font-mono text-amber-500/60 uppercase">Runtime: Continuous</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 flex-grow">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                <div className="p-4 space-y-3 font-mono-tech text-[10px] border-r border-white/5">
                  {logs.slice(0, 5).map((log, i) => (
                    <div key={i} className="flex items-start gap-3 border-b border-white/5 pb-3 last:border-0 group">
                      <div className="text-slate-600">{log.time}</div>
                      <div className="flex-1">
                        <div className="text-cyan-400 group-hover:text-cyan-300 transition-colors">{log.event}</div>
                        <div className="text-slate-700 mt-0.5">DEV_ID: {log.id}</div>
                      </div>
                      <div className="text-emerald-500 font-bold">{log.status}</div>
                    </div>
                  ))}
                </div>
                <div className="p-4 space-y-3 font-mono-tech text-[10px]">
                  {logs.slice(5, 10).map((log, i) => (
                    <div key={i} className="flex items-start gap-3 border-b border-white/5 pb-3 last:border-0 group">
                      <div className="text-slate-600">{log.time}</div>
                      <div className="flex-1">
                        <div className="text-amber-500 group-hover:text-amber-400 transition-colors">{log.event}</div>
                        <div className="text-slate-700 mt-0.5">DEV_ID: {log.id}</div>
                      </div>
                      <div className="text-emerald-500 font-bold">{log.status}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-auto p-4 bg-black/20 border-t border-white/5 flex justify-between items-center">
                <div className="flex items-center gap-2 text-[8px] text-slate-500 uppercase tracking-widest font-bold">
                   <Cpu size={10} /> ESP32-S3 SWARM COMPUTE MODULE
                </div>
                <div className="text-[8px] text-cyan-400 font-mono">
                   NODE_SYNCHRONIZATION: 100% (50/50)
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="pt-12 text-center border-t border-white/5 opacity-40 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-700">
           <div className="flex flex-col items-center gap-2">
              <span className="text-[10px] font-mono-tech uppercase tracking-[0.4em] text-cyan-400">Evuro™ Technical Foundation</span>
              <p className="max-w-2xl text-[10px] text-slate-500 leading-relaxed uppercase tracking-widest font-bold">
                 Proprietary 128-band Near-Infrared deconvolution technology. Total swarm deployment monitored via global IoT geographical signal ingestion for clinical biometric capture.
              </p>
           </div>
        </div>
      </main>
    </div>
  );
}
