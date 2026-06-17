'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

const LOGO_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9843037033-ce692.firebasestorage.app/o/Screenshot_20251002-162912.png?alt=media&token=e5c5b276-dca3-41df-9cb4-8a28bbd427e2";

interface BrandingBlockProps {
  className?: string;
  logoSize?: number;
  textColor?: string;
}

/**
 * EVURO INC — Central Branding Component
 * Enforces the strict 40px (10mm) vertical gap between logo baseline 
 * and the neon green Maximuseneca signature.
 */
export function BrandingBlock({ className, logoSize = 16, textColor = "text-amber-500" }: BrandingBlockProps) {
  const sizeClass = `w-${logoSize} h-${logoSize}`;
  
  return (
    <div className={cn("flex flex-col items-center", className)}>
      <div className={cn("relative aspect-square overflow-hidden rounded-md border border-white/10 shadow-lg", sizeClass)}>
        <Image src={LOGO_URL} alt="ScooperLeash Logo" fill className="object-cover" priority />
      </div>
      <div className="flex flex-col items-center relative h-[60px] justify-start">
        <span className={cn("text-[10px] uppercase tracking-[0.2em] font-bold mt-[12px] z-10", textColor)}>
          Daily Wellness Index
        </span>
        <span className="text-[8px] uppercase tracking-[0.3em] text-[#39FF14] font-mono absolute top-[40px] whitespace-nowrap">
          Design by Maximuseneca
        </span>
      </div>
    </div>
  );
}
