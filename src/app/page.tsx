'use client';

import React from 'react';
import Header from '@/components/app/header';
import { Card, CardContent } from '@/components/ui/card';

function InsureChimePitch() {
  return (
    <div className="max-w-2xl mx-auto py-12 animate-fade-in">
      <Card className="shadow-lg">
        <CardContent className="p-8 space-y-6">
          <div className="text-lg font-serif">
            <p>Mr. President Christiana</p>
            <p>Happy Birthday to you</p>
          </div>
          <p className="font-serif text-lg leading-relaxed">
            You've built a fortress of trust in traditional auto insurance. But the market is evolving—and InsureChime is the bridge between legacy protection and fintech-powered reward.
          </p>
          <p className="font-serif text-lg leading-relaxed">
            This isn't disruption. It's evolution—with your brand still front and center.
          </p>
          <p className="font-serif text-lg leading-relaxed">
            By offering InsureChime, you're not just modernizing— you're aligning with the same mega-forces BlackRock calls "the future of finance".
          </p>
          <p className="font-serif text-lg leading-relaxed">
            You've earned trust. We've built the tech. Let's combine forces and give your policyholders a reason to stay, engage, and refer.
          </p>
          <p className="font-serif text-xl font-bold">
            Sell InsureChime. Elevate your legacy.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}


export default function ScooperleashDemoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 text-foreground font-body">
      <Header />
      <main className="max-w-6xl mx-auto px-6 py-8">
        <InsureChimePitch />
      </main>
    </div>
  );
}
