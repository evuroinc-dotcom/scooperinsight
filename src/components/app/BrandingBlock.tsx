'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

const LOGO_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9843037033-ce692.firebasestorage.app/o/Screenshot_20251002-162912.png?alt=media&token=e5c5b276-dca3-41df-9cb4-8a28bbd427e2";

interface BrandingBlockProps {
  className?: string;
  logoSize?: number;
  textColor?: string;
  hideSignature?: boolean;
}

/**
 * EVURO INC — Central Branding Component (HD Edition)
 * Enforces the strict 40px (10mm) vertical gap between logo baseline 
 * and the neon green Maximuseneca signature.
 */
export function BrandingBlock({ 
  className, 
  logoSize = 16, 
  textColor = "text-amber-500",
  hideSignature = false
}: BrandingBlockProps) {
  const sizeClass = `w-${logoSize} h-${logoSize}`;
  
  return (
    <div className={cn("flex flex-col items-center", className)}>
      <div className={cn("relative aspect-square overflow-hidden rounded-md border border-white/20 shadow-[0_10px_30px_rgba(0,0,0,0.4)] transition-transform duration-500 hover:scale-105", sizeClass)}>
        <Image 
          src={LOGO_URL} 
          alt="ScooperLeash Logo" 
          fill 
          className="object-cover" 
          quality={100}
          priority 
        />
      </div>
      {!hideSignature && (
        <div className="flex flex-col items-center relative h-[60px] justify-start">
          <span className={cn("text-[11px] uppercase tracking-[0.25em] font-extrabold mt-[12px] z-10 drop-shadow-sm", textColor)}>
            Daily Wellness Index
          </span>
          <span className="text-[9px] uppercase tracking-[0.4em] text-[#39FF14] font-mono absolute top-[40px] whitespace-nowrap opacity-90 drop-shadow-[0_0_8px_rgba(57,255,20,0.4)]">
            Design by Maximuseneca
          </span>
        </div>
      )}
    </div>
  );
}
