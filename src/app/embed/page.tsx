'use client';
import { AppFlow } from '@/components/app/AppFlow';
import React from 'react';

// This page renders the core application flow without the header and footer,
// making it suitable for embedding in an iframe.
export default function EmbedPage() {
  return (
    <main className="flex flex-col h-screen w-screen bg-background">
        <AppFlow />
    </main>
  );
}
