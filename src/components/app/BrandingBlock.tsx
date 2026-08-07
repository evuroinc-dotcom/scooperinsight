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
 * ScooperInsight ® — Central Branding Component
 * Enforces strict logo rendering with high visibility and deep shadows.
 * Designed to dominate visual weight in technical layouts.
 */
export function BrandingBlock({ 
  className, 
  logoSize = 32, 
  textColor = "text-amber-500",
  hideSignature = false
}: BrandingBlockProps) {
  const sizeValue = logoSize * 4;
  
  return (
    <div className={cn("flex flex-col items-center", className)}>
      <div 
        className={cn(
          "relative aspect-square overflow-hidden rounded-lg border border-white/20 shadow-[0_30px_60px_rgba(0,0,0,0.8)] transition-transform duration-700 hover:scale-110 z-[200]"
        )}
        style={{ width: `${sizeValue}px`, height: `${sizeValue}px` }}
      >
        <Image 
          src={LOGO_URL} 
          alt="ScooperInsight ® Premium Logo" 
          fill 
          className="object-cover" 
          quality={100}
          priority 
          style={{ filter: 'contrast(1.1) brightness(1.05) drop-shadow(0 0 20px rgba(0,0,0,0.5))' }}
        />
      </div>
      {!hideSignature && (
        <div className="flex flex-col items-center relative h-[70px] justify-start">
          <span className={cn("text-[15px] uppercase tracking-[0.4em] font-extrabold mt-[20px] z-10 drop-shadow-lg", textColor)}>
            ScooperInsight ®
          </span>
          <span className="text-[11px] uppercase tracking-[0.5em] text-[#39FF14] font-mono absolute top-[52px] whitespace-nowrap opacity-100 drop-shadow-[0_0_15px_rgba(57,255,20,0.7)]">
            Daily Wellness Index
          </span>
        </div>
      )}
    </div>
  );
}
