'use client';

import { useLayout } from './LayoutProvider';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import React from 'react';

export function LayoutWidthWrapper({ children }: { children: React.ReactNode }) {
  const { mode } = useLayout();
  const pathname = usePathname();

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
    <div className={cn(
      "w-full min-h-screen bg-background border-white/10 shadow-2xl relative flex flex-col transition-all duration-500 ease-in-out overflow-x-hidden",
      (mode === 'compact' && !forceFullWidth) ? "max-w-[450px] border-x" : "max-w-none border-none"
    )}>
      {children}
    </div>
  );
}