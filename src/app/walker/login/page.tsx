
'use client';

import React from 'react';
import Header from '@/components/app/header';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Mail } from 'lucide-react';

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
);

const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 12a4 4 0 1 0 4 4V8a8 8 0 1 1-8-8" />
    </svg>
);

export default function WalkerLoginPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 text-foreground font-body">
      <Header />
      <main className="flex-grow flex items-center justify-center w-full">
        <Card className="w-full max-w-sm">
            <CardHeader className="text-center">
                <CardTitle className="text-2xl">Walker Login</CardTitle>
                <CardDescription>Sign in with your social account to continue.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
                <Button className="w-full" variant="outline"><FacebookIcon className="mr-2" />Login with Facebook</Button>
                <Button className="w-full" variant="outline"><TikTokIcon className="mr-2" />Login with TikTok</Button>
                <Button className="w-full" variant="outline"><Mail className="mr-2" />Login with Gmail</Button>
                <div className="text-center pt-4">
                    <Button asChild variant="link">
                        <Link href="/walker">Back to Dashboard</Link>
                    </Button>
                </div>
            </CardContent>
        </Card>
      </main>
      <footer className="text-center text-muted-foreground text-sm p-4 border-t">
        <div className="flex justify-center items-center space-x-4">
          <span>© 2025 EVURO</span>
          <span className="text-gray-400">|</span>
          <Link href="/owner" className="hover:text-primary transition-colors">Owner Portal</Link>
          <span className="text-gray-400">|</span>
          <Link href="/walker" className="hover:text-primary transition-colors">Walker View</Link>
          <span className="text-gray-400">|</span>
          <Link href="/terms" className="hover:text-primary transition-colors">Terms of Use</Link>
          <span className="text-gray-400">|</span>
          <Link href="/privacy" className="hover:text-primary transition-colors">Privacy & Data Security</Link>
        </div>
      </footer>
    </div>
  );
}
