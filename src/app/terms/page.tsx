'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

/**
 * ScooperInsight ® — Terms of Use
 * Resolved hydration errors by using state for dynamic copyright year.
 */
export default function TermsOfUsePage() {
  const [currentYear, setCurrentYear] = useState<number | null>(null);
  const [lastUpdated, setLastUpdated] = useState("");

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
    setLastUpdated(new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }));
  }, []);

  return (
    <div className="flex-grow max-w-4xl mx-auto px-6 py-8 w-full">
      <div className="prose dark:prose-invert max-w-none">
        <h1 className="font-playfair italic">ScooperInsight ® Copyright & Trademark Statement</h1>
        <p className="text-muted-foreground font-mono text-[10px] uppercase tracking-widest">Last updated: {lastUpdated || "Syncing..."}</p>

        <h2>Copyright Notice</h2>
        <p>© {currentYear || 2026} ScooperInsight ® Inc. All rights reserved.</p>
        <p>All content, designs, hardware schematics, software code, branding assets, and documentation available through the ScooperInsight ® platform—including ScooperLeash™, EVURODOGWALKER™, and related applications—are the exclusive property of ScooperInsight ® Inc.</p>

        <h2>Trademark Notice</h2>
        <p>ScooperInsight ®, ScooperLeash™, EVURODOGWALKER™, InsureChime™, PitchTube™, and all associated logos, product names, and brand identifiers are trademarks or registered trademarks of ScooperInsight ® Inc.</p>

        <h2>Reservation of Rights</h2>
        <p>ScooperInsight ® Inc. actively monitors and enforces its intellectual property rights. All rights not expressly granted herein are reserved.</p>
      </div>
    </div>
  );
}
