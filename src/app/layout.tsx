
'use client';

import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { usePathname } from 'next/navigation';
import Header from '@/components/app/header';
import Footer from '@/components/app/footer';

// Not exporting metadata anymore as it's a client component
// export const metadata: Metadata = {
//   title: 'EvuroPet',
//   description: 'Health Insights in Every Scoop',
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isSpecialPage = pathname === '/check-data' || pathname === '/enhanced-report';

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>EvuroPet</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Syne:wght@700;800&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        {!isSpecialPage && <Header />}
        {children}
        {!isSpecialPage && <Footer />}
        <Toaster />
      </body>
    </html>
  );
}
