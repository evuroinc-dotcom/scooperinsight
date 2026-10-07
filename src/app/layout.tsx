import type { Metadata, Viewport } from 'next';
import ClientLayout from './ClientLayout';
import './globals.css';
import React from 'react';

const LOGO_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9843037033-ce692.firebasestorage.app/o/Screenshot_20251002-162912.png?alt=media&token=e5c5b276-dca3-41df-9cb4-8a28bbd427e2";

/**
 * ScooperInsight ® — Production Metadata Architecture
 * Enforces canonical domain mapping for scooperleash.com
 */
export const metadata: Metadata = {
  metadataBase: new URL('https://www.scooperleash.com'),
  title: "ScooperInsight ® — Daily Wellness Index",
  description: "Revolutionary 128-band NIR technology for pet health monitoring. Real-time veterinary-grade insights delivered to your dashboard.",
  keywords: ["pet health", "NIR technology", "dog wellness", "biometric scan", "ScooperInsight", "scooperleash"],
  authors: [{ name: "ScooperInsight ® INC" }],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "ScooperInsight ® — Daily Wellness Index",
    description: "Revolutionary NIR technology for pet health monitoring.",
    url: 'https://www.scooperleash.com',
    siteName: 'ScooperInsight',
    images: [
      {
        url: 'https://firebasestorage.googleapis.com/v0/b/studio-9843037033-ce692.firebasestorage.app/o/Screenshot_20251002-162912.png?alt=media',
        width: 1200,
        height: 630,
        alt: 'ScooperInsight ® Platform Preview',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "ScooperInsight ® — Daily Wellness Index",
    description: "Revolutionary NIR technology for pet health monitoring.",
    images: ['https://firebasestorage.googleapis.com/v0/b/studio-9843037033-ce692.firebasestorage.app/o/Screenshot_20251002-162912.png?alt=media'],
  },
  icons: {
    icon: [
      { url: LOGO_URL, type: 'image/png' },
    ],
    shortcut: [LOGO_URL],
    apple: [
      { url: LOGO_URL, sizes: '180x180', type: 'image/png' },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#060b0d",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Syne:wght@700;800&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=DM+Mono:wght@400;500&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased selection:bg-amber-500/30">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
