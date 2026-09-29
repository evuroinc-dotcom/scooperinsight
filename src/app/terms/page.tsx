'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

/**
 * ScooperInsight ® — Terms of Use
 * Updated to reflect Evuro Inc as parent company and ScooperLeash USA LLC as DBA.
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
        <h1 className="font-playfair italic text-burgundy">Legal Statement & Terms of Use</h1>
        <p className="text-muted-foreground font-mono text-[10px] uppercase tracking-widest">Last updated: {lastUpdated || "Syncing..."}</p>

        <h2>Corporate Structure</h2>
        <p>
          The ScooperInsight® platform and associated hardware are owned and operated by <strong>Evuro Inc.</strong> (Parent Company), 
          doing business as <strong>ScooperLeash USA LLC</strong>. All references to "the company," "platform," or "service" 
          encompass the integrated offering of <strong>ScooperLeash hardware + ScooperInsight®</strong>.
        </p>

        <h2>Copyright Notice</h2>
        <p>© {currentYear || 2026} Evuro Inc. All rights reserved.</p>
        <p>
          All content, designs, 128-band NIR hardware schematics, software code, branding assets, and documentation available 
          through the ScooperInsight® platform—including the ScooperLeash™ device and the Evuro™ Technical Gateway—are the 
          exclusive property of Evuro Inc. and its subsidiary ScooperLeash USA LLC.
        </p>

        <h2>Trademark Notice</h2>
        <p>
          ScooperInsight®, ScooperLeash™, Evuro™, BaDu-55™, Rwal™, and all associated logos, product names, and brand identifiers 
          are trademarks or registered trademarks of Evuro Inc. The specific integration of the 
          <strong>ScooperLeash hardware + ScooperInsight</strong> intelligence engine is protected under international patent and trademark laws.
        </p>

        <h2>Reservation of Rights</h2>
        <p>
          Evuro Inc. and ScooperLeash USA LLC actively monitor and enforce their intellectual property rights. 
          The unauthorized reproduction of clinical reports or hardware deconvolution logic is strictly prohibited. 
          All rights not expressly granted herein are reserved.
        </p>
      </div>
    </div>
  );
}
