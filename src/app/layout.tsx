'use client';

import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { usePathname } from 'next/navigation';
import Header from '@/components/app/header';
import Footer from '@/components/app/footer';
import { FirebaseClientProvider } from '@/firebase';
import React, { useState, createContext, useContext, useEffect } from 'react';
import { cn } from '@/lib/utils';

type LayoutMode = 'compact' | 'full';

interface LayoutContextType {
  mode: LayoutMode;
  setMode: (mode: LayoutMode) => void;
}

const LayoutContext = createContext<LayoutContextType | undefined>(undefined);

export function useLayout() {
  const context = useContext(LayoutContext);
  if (!context) throw new Error('useLayout must be used within a LayoutProvider');
  return context;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const [mode, setMode] = useState<LayoutMode>('compact');
  
  useEffect(() => {
    const saved = localStorage.getItem('si_layout_mode') as LayoutMode;
    if (saved) setMode(saved);

    const handleContextMenu = (e: MouseEvent) => {
      if ((e.target as HTMLElement).tagName === 'IMG') {
        e.preventDefault();
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    return () => document.removeEventListener('contextmenu', handleContextMenu);
  }, []);

  const handleSetMode = (newMode: LayoutMode) => {
    setMode(newMode);
    localStorage.setItem('si_layout_mode', newMode);
  };

  const isSpecialPage = [
    '/check-data', 
    '/enhanced-report', 
    '/science', 
    '/plans', 
    '/gallery', 
    '/checkout', 
    '/protocol/ledger', 
    '/concierge/storyboard', 
    '/protocol/edge', 
    '/walker/dashboard'
  ].includes(pathname);

  const forceFullWidth = isSpecialPage;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>ScooperInsight — Daily Wellness Index</title>
        <meta name="description" content="Revolutionary NIR technology for pet health monitoring." />
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/icons/favicon-32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/icons/favicon-16.png" />
        <link rel="shortcut icon" href="/icons/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Exo+2:ital,wght@0,200;0,300;0,400;0,700;0,900;1,200&family=Inter:wght@400;500;600;700;800&family=Space+Mono:wght@400;700&family=Syne:wght@700;800&family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,700;1,9..144,400&family=Rajdhani:wght@300;400;500;600;700&family=Crimson+Pro:ital,wght@0,300;0,400;1,300;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@200;300;400;500;600&family=IBM+Plex+Mono:wght@300;400;500&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=DM+Mono:wght@400;500&family=Bebas+Neue&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-black flex justify-center transition-colors duration-500">
        <LayoutContext.Provider value={{ mode, setMode: handleSetMode }}>
          <div className={cn(
            "w-full min-h-screen bg-background border-white/10 shadow-2xl relative flex flex-col transition-all duration-500 ease-in-out overflow-x-hidden",
            (mode === 'compact' && !forceFullWidth) ? "max-w-[450px] border-x" : "max-w-none border-none"
          )}>
            <FirebaseClientProvider>
              {!isSpecialPage && <Header />}
              <main className="flex-grow flex flex-col">{children}</main>
              {!isSpecialPage && <Footer />}
              <Toaster />
            </FirebaseClientProvider>
          </div>
        </LayoutContext.Provider>
      </body>
    </html>
  );
}