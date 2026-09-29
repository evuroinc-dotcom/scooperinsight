'use client';

import React, { useState, useEffect } from 'react';
import { Globe, Shield, Zap, Terminal, Activity, Cpu, Binary } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

/**
 * ScooperInsight ® — Evuro™ NIR Technical Gateway
 * High-fidelity hardware telemetry reflecting 128-band spectral deconvolution.
 */
export default function EdgeGatewayPage() {
  const [logs, setLogs] = useState<{ id: string; event: string; status: string; time: string }[]>([]);
  const [trafficData, setTrafficData] = useState<{ time: string; stability: number; jitter: number }[]>([]);

  useEffect(() => {
    // Initialize mock stability data to prevent hydration mismatch
    const data = Array.from({ length: 24 }, (_, i) => ({
      time: `${i}:00`,
      stability: 98 + Math.random() * 1.5,
      jitter: Math.floor(Math.random() * 5) + 2,
    }));
    setTrafficData(data);

    const events = [
      "NIR_STABILIZE_ACTIVE", 
      "ESP32_DECONVOLUTION", 
      "AES_256_HANDSHAKE", 
      "CAL_DRIFT_COMPENSATION", 
      "ABSORBANCE_MATH_SYNC",
      "BLE_TX_PACKET_SEAL"
    ];
    
    const interval = setInterval(() => {
      const newLog = {
        id: Math.random().toString(36).substr(2, 9).toUpperCase(),
        event: events[Math.floor(Math.random() * events.length)],
        status: "CRC_OK",
        time: new Date().toLocaleTimeString(),
      };
      setLogs(prev => [newLog, ...prev].slice(0, 8));
    }, 2000);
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
      `}</style>

      <div className="fixed inset-0 evuro-glow pointer-events-none" />

      <main className="max-w-7xl mx-auto p-6 space-y-6 pt-10 relative z-10">
        <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-6">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-cyan-400">Evuro™ Technology</span>
            <h1 className="text-2xl font-syne font-extrabold text-white">NIR Technical Gateway</h1>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full">
            <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_#22d3ee]" />
            <span className="text-[9px] font-bold text-cyan-400 uppercase tracking-widest">Protocol V4.2 ACTIVE</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Packet Integrity', val: '99.98%', icon: Shield, color: 'text-cyan-400' },
            { label: 'Deconvolution ms', val: '4.2ms', icon: Binary, color: 'text-amber-500' },
            { label: 'Calibration Drift', val: '±0.02nm', icon: Activity, color: 'text-emerald-500' },
            { label: 'BLE Signal SNR', val: '24.8 dB', icon: Zap, color: 'text-blue-500' },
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
          <Card className="lg:col-span-2 bg-[#0c1417] border-white/5 overflow-hidden shadow-2xl">
            <CardHeader className="border-b border-white/5 py-4">
              <CardTitle className="text-xs uppercase tracking-[0.2em] text-slate-500 flex items-center gap-2">
                <Activity size={14} className="text-cyan-400" />
                Spectral Packet Stability (%)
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
            </CardContent>
          </Card>

          <Card className="bg-[#0c1417] border-white/5 flex flex-col shadow-2xl">
            <CardHeader className="border-b border-white/5 py-4">
              <CardTitle className="text-xs uppercase tracking-[0.2em] text-slate-500 flex items-center gap-2">
                <Terminal size={14} className="text-amber-500" />
                Hardware Firmware Logic
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 flex-grow">
              <div className="p-4 space-y-4 font-mono-tech text-[10px]">
                {logs.map((log) => (
                  <div key={log.id} className="flex items-start gap-3 border-b border-white/5 pb-3 last:border-0 group">
                    <div className="text-slate-600">{log.time}</div>
                    <div className="flex-1">
                      <div className="text-cyan-400 group-hover:text-cyan-300 transition-colors">{log.event}</div>
                      <div className="text-slate-700 mt-0.5">DEV_ID: {log.id}</div>
                    </div>
                    <div className="text-emerald-500 font-bold">{log.status}</div>
                  </div>
                ))}
              </div>
              <div className="mt-auto p-4 bg-black/20 border-t border-white/5">
                <div className="flex items-center gap-2 text-[8px] text-slate-500 uppercase tracking-widest font-bold">
                   <Cpu size={10} /> ESP32-S3 COMPUTE MODULE
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="pt-12 text-center border-t border-white/5 opacity-40 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-700">
           <div className="flex flex-col items-center gap-2">
              <span className="text-[10px] font-mono-tech uppercase tracking-[0.4em] text-cyan-400">Technical Foundation Layer</span>
              <p className="max-w-2xl text-[10px] text-slate-500 leading-relaxed uppercase tracking-widest font-bold">
                 Proprietary 128-band Near-Infrared deconvolution technology optimized for low-latency clinical biometric capture.
              </p>
           </div>
        </div>
      </main>
    </div>
  );
}
