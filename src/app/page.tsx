'use client';

import React from 'react';
import { AppFlow } from '@/components/app/AppFlow';

/**
 * The main entry point of the application.
 * The Header and Footer are provided by the root layout.
 */
export default function AppShellPage() {
  return (
    <div className="flex flex-col flex-grow text-foreground font-body">
      <AppFlow />
    </div>
  );
}
