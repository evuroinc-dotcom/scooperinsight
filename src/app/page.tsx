'use client';

import React from 'react';
import Header from '@/components/app/header';
import Footer from '@/components/app/footer';
import { AppFlow } from '@/components/app/AppFlow';

// This component now orchestrates the entire user flow.
export default function AppShellPage() {
  return (
    <div className="flex flex-col min-h-screen text-foreground font-body">
      <Header />
      <main className="flex-grow flex flex-col">
        <AppFlow />
      </main>
      <Footer />
    </div>
  );
}
