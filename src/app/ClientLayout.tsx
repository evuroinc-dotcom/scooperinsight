'use client';

import WelcomeMessage from "@/components/WelcomeMessage";
import React from 'react';
import { Toaster } from "@/components/ui/toaster";
import Header from '@/components/app/header';
import Footer from '@/components/app/footer';
import { FirebaseClientProvider } from '@/firebase';
import { LayoutProvider } from '@/components/app/LayoutProvider';
import { LayoutWidthWrapper } from '@/components/app/LayoutWidthWrapper';

/**
 * EVURO INC — Client-Side Provider Architecture
 * Encapsulates all interactive providers, layout state, 
 * and global UI components for the ScooperInsight platform.
 */
export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LayoutProvider>
      <FirebaseClientProvider>
        <LayoutWidthWrapper>
          <Header />
          <main className="flex-grow flex flex-col w-full min-h-screen">
            <WelcomeMessage />
{children}
          </main>
          <Footer />
          <Toaster />
        </LayoutWidthWrapper>
      </FirebaseClientProvider>
    </LayoutProvider>
  );
}
