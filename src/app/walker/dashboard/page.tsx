'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Clock, MapPin, Bell, User, ChevronRight, Activity, Zap, CheckCircle2, MoreHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

const LOGO_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9843037033-ce692.firebasestorage.app/o/Screenshot_20251002-162912.png?alt=media&token=e5c5b276-dca3-41df-9cb4-8a28bbd427e2";

const BrandingBlock = ({ className }: { className?: string }) => (
  <div className={cn("flex flex-col items-center", className)}>
    <div className="relative w-12 h-12 aspect-square overflow-hidden rounded-md border border-white/5 shadow-md">
      <Image src={LOGO_URL} alt="ScooperLeash Logo" fill className="object-cover" />
    </div>
    <div className="flex flex-col items-center relative h-[50px] justify-start">
      <span className="text-[9px] uppercase tracking-[0.2em] text-emerald-500 font-bold mt-[10px] z-10">
        Daily Wellness Index
      </span>
      <span className="text-[7px] uppercase tracking-[0.3em] text-[#39FF14] font-mono absolute top-[34px] whitespace-nowrap">
        Design by Maximuseneca
      </span>
    </div>
  </div>
);

export default function WalkerDashboardPage() {
  const [activeTab, setActiveTab] = useState<'jobs' | 'schedule' | 'history'>('jobs');

  const jobs = [
    { id: 'JOB-412', resident: 'Unit 14B', pet: 'Biscuit (Dog)', service: '30m Walk', status: 'URGENT', time: 'Right Now', urgency: 'high' },
    { id: 'JOB-408', resident: 'Unit 09A', pet: 'Luna (Cat)', service: 'Drop-in', status: 'CONFIRMED', time: '12:30 PM', urgency: 'normal' },
  ];

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#1a1a1a] font-inter selection:bg-emerald-500/20">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Mono:wght@400;500&display=swap');
        .font-syne { font-family: 'Syne', sans-serif; }
        .font-mono-tech { font-family: 'DM Mono', monospace; }
      `}</style>

      {/* WALKER HEADER */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200 px-6 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4">
          <Link href="/" className="text-slate-400 hover:text-emerald-600 transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <div className="flex flex-col">
            <span className="text-[9px] font-bold uppercase tracking-widest text-emerald-600">Walker Operations Portal</span>
            <h1 className="text-lg font-syne font-extrabold text-[#1a1a1a]">Marcus J.</h1>
          </div>
        </div>
        <div className="relative">
          <Bell size={20} className="text-slate-400" />
          <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white" />
        </div>
      </header>

      <main className="max-w-lg mx-auto p-5 space-y-6 pb-32">
        
        {/* AVAILABILITY TOGGLE */}
        <Card className="bg-emerald-600 text-white border-none shadow-lg shadow-emerald-600/20 overflow-hidden">
          <CardContent className="p-6 flex items-center justify-between">
            <div className="space-y-1">
              <div className="text-[10px] font-bold uppercase tracking-widest opacity-70">Edge Status</div>
              <div className="text-lg font-syne font-bold flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                Active & Ready
              </div>
            </div>
            <div className="text-right">
              <div className="text-[10px] font-bold uppercase tracking-widest opacity-70">Today</div>
              <div className="text-xl font-bold font-mono-tech">$142.50</div>
            </div>
          </CardContent>
        </Card>

        {/* TABS */}
        <div className="flex p-1 bg-slate-200/50 rounded-xl">
          {(['jobs', 'schedule', 'history'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "flex-1 py-2 text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all",
                activeTab === tab ? "bg-white text-emerald-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* JOBS LIST */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">Incoming Requests</h2>
            <Badge variant="outline" className="border-emerald-600/20 text-emerald-600 bg-emerald-50 text-[9px]">2 New</Badge>
          </div>

          {jobs.map((job) => (
            <Card key={job.id} className={cn(
              "border-none shadow-md hover:shadow-lg transition-all overflow-hidden group",
              job.urgency === 'high' ? "bg-rose-50" : "bg-white"
            )}>
              <CardContent className="p-0">
                <div className="p-5 flex items-start gap-4">
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0",
                    job.urgency === 'high' ? "bg-rose-500 text-white" : "bg-emerald-500/10 text-emerald-600"
                  )}>
                    {job.urgency === 'high' ? <Zap size={24} /> : <Clock size={24} />}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <div className="text-[9px] font-mono-tech text-slate-400">{job.id}</div>
                      <Badge variant="outline" className={cn(
                        "text-[8px] font-bold tracking-widest uppercase px-1.5 py-0.5",
                        job.urgency === 'high' ? "border-rose-500 text-rose-500" : "border-emerald-500 text-emerald-500"
                      )}>
                        {job.status}
                      </Badge>
                    </div>
                    <div className="text-sm font-bold text-slate-900">{job.resident} · {job.pet}</div>
                    <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-1">
                      <MapPin size={10} /> The Meridian · 0.2mi
                    </div>
                  </div>
                </div>
                <div className="px-5 py-3 bg-black/5 flex items-center justify-between border-t border-black/5">
                   <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{job.time}</div>
                   <Button size="sm" className={cn(
                     "rounded-full h-8 px-5 text-[10px] font-bold uppercase tracking-widest border-none",
                     job.urgency === 'high' ? "bg-rose-500 hover:bg-rose-600 text-white" : "bg-emerald-600 hover:bg-emerald-700 text-white"
                   )}>
                     Accept Dispatch
                   </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* EDGE ANALYTICS MOCK */}
        <div className="pt-6 border-t border-slate-200">
           <div className="bg-white rounded-2xl p-5 border border-slate-200 space-y-4">
             <div className="flex items-center gap-3">
                <Activity className="text-emerald-500" size={18} />
                <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Sync Performance</span>
             </div>
             <div className="grid grid-cols-2 gap-3">
               <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                 <div className="text-[8px] text-slate-400 uppercase font-bold mb-1">NIR Ingestion</div>
                 <div className="text-sm font-bold text-emerald-600">Active · 98%</div>
               </div>
               <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                 <div className="text-[8px] text-slate-400 uppercase font-bold mb-1">Latency</div>
                 <div className="text-sm font-bold text-emerald-600">12ms (Edge)</div>
               </div>
             </div>
           </div>
        </div>

        <div className="text-center pt-10">
          <BrandingBlock className="opacity-40" />
          <div className="mt-8 text-[9px] font-mono-tech text-slate-400 uppercase tracking-[0.3em]">
             Authorized Worker ID: MARK-901-EVUR
          </div>
        </div>

      </main>

      {/* MOBILE NAV BAR */}
      <nav className="fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 px-8 py-4 flex items-center justify-between z-50">
        <div className="flex flex-col items-center gap-1 text-emerald-600">
          <Activity size={20} />
          <span className="text-[8px] font-bold uppercase">Dashboard</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-slate-300">
          <MapPin size={20} />
          <span className="text-[8px] font-bold uppercase">Map</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-slate-300">
          <User size={20} />
          <span className="text-[8px] font-bold uppercase">Profile</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-slate-300">
          <MoreHorizontal size={20} />
          <span className="text-[8px] font-bold uppercase">More</span>
        </div>
      </nav>

    </div>
  );
}
