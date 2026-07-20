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
 * Enforces strict logo rendering with high visibility.
 */
export function BrandingBlock({ 
  className, 
  logoSize = 24, 
  textColor = "text-amber-500",
  hideSignature = false
}: BrandingBlockProps) {
  const sizeValue = logoSize * 4;
  
  return (
    <div className={cn("flex flex-col items-center", className)}>
      <div 
        className={cn(
          "relative aspect-square overflow-hidden rounded-lg border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.6)] transition-transform duration-700 hover:scale-110 z-[200]"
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
          unoptimized={false}
          style={{ filter: 'contrast(1.1) brightness(1.05) drop-shadow(0 0 15px rgba(0,0,0,0.4))' }}
        />
      </div>
      {!hideSignature && (
        <div className="flex flex-col items-center relative h-[60px] justify-start">
          <span className={cn("text-[13px] uppercase tracking-[0.3em] font-extrabold mt-[16px] z-10 drop-shadow-md", textColor)}>
            ScooperInsight ®
          </span>
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#39FF14] font-mono absolute top-[44px] whitespace-nowrap opacity-100 drop-shadow-[0_0_12px_rgba(57,255,20,0.6)]">
            Daily Wellness Index
          </span>
        </div>
      )}
    </div>
  );
}
