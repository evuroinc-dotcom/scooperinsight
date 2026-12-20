'use client';

import React from 'react';
import { AppFlow } from '@/components/app/AppFlow';
import AuthGate from '@/components/AuthGate';

export default function AppShellPage() {
  return (
    <AuthGate>
      <div className="flex flex-col flex-grow text-foreground font-body">
        <AppFlow />
      </div>
    </AuthGate>
  );
}
