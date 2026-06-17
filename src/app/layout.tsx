import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import Header from '@/components/app/header';
import Footer from '@/components/app/footer';
import { FirebaseClientProvider } from '@/firebase';
import React from 'react';
import { LayoutProvider } from '@/components/app/LayoutProvider';
import { LayoutWidthWrapper } from '@/components/app/LayoutWidthWrapper';
import { Metadata, Viewport } from 'next';

export const metadata: Metadata = {
  title: "ScooperInsight — Daily Wellness Index",
  description: "Revolutionary NIR technology for pet health monitoring.",
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/icons/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/icons/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Exo+2:ital,wght@0,200;0,300;0,400;0,700;0,900;1,200&family=Inter:wght@400;500;600;700;800&family=Space+Mono:wght@400;700&family=Syne:wght@700;800&family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,700;1,9..144,400&family=Rajdhani:wght@300;400;500;600;700&family=Crimson+Pro:ital,wght@0,300;0,400;1,300;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@200;300;400;500;600&family=IBM+Plex+Mono:wght@300;400;500&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=DM+Mono:wght@400;500&family=Bebas+Neue&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-black flex justify-center transition-colors duration-500">
        <LayoutProvider>
          <LayoutWidthWrapper>
            <FirebaseClientProvider>
              <Header />
              <main className="flex-grow flex flex-col">{children}</main>
              <Footer />
              <Toaster />
            </FirebaseClientProvider>
          </LayoutWidthWrapper>
        </LayoutProvider>
      </body>
    </html>
  );
}
