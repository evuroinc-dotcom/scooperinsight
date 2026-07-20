import type { Metadata, Viewport } from 'next';
import ClientLayout from './ClientLayout';
import './globals.css';
import React from 'react';

/**
 * ScooperInsight ® — Server-Side Metadata Architecture
 * Metadata and Viewport exports are restricted to Server Components.
 * This file handles SEO and PWA discovery for scooperleash.com.
 */
export const metadata: Metadata = {
  metadataBase: new URL('https://www.scooperleash.com'),
  title: "ScooperInsight ® — Daily Wellness Index",
  description: "Revolutionary NIR technology for pet health monitoring. Real-time veterinary-grade insights delivered to your dashboard.",
  keywords: ["pet health", "NIR technology", "dog wellness", "biometric scan", "ScooperInsight"],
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
        alt: 'ScooperInsight Platform Preview',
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
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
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
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Exo+2:ital,wght@0,200;0,300;0,400;0,700;0,900;1,200&family=Inter:wght@400;500;600;700;800&family=Space+Mono:wght@400;700&family=Syne:wght@700;800&family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,700;1,9..144,400&family=Rajdhani:wght@300;400;500;600;700&family=Crimson+Pro:ital,wght@0,300;0,400;1,300;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@200;300;400;500;600&family=IBM+Plex+Mono:wght@300;400;500&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=DM+Mono:wght@400;500&family=Bebas+Neue&family=JetBrains+Mono:wght@300;400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
