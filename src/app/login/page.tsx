'use client';

import React from 'react';
import Header from '@/components/app/header';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PawPrint, Footprints } from 'lucide-react';

export default function LoginPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 text-foreground font-body">
      <Header />
      <main className="flex-grow flex items-center justify-center w-full px-6">
        <Card className="w-full max-w-md">
            <CardHeader className="text-center">
                <CardTitle className="text-2xl font-bold">Welcome!</CardTitle>
                <CardDescription>Please select your role to login or sign up.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Button asChild variant="outline" className="h-24 flex-col">
                        <Link href="/owner">
                            <PawPrint className="w-8 h-8 mb-2" />
                            <span className="font-semibold">Pet Parent</span>
                        </Link>
                    </Button>
                    <Button asChild variant="outline" className="h-24 flex-col">
                        <Link href="/walker/login">
                            <Footprints className="w-8 h-8 mb-2" />
                            <span className="font-semibold">Dog Walker</span>
                        </Link>
                    </Button>
                </div>
                 <div className="text-center pt-4">
                    <Button asChild variant="link">
                        <Link href="/">Back to Demo</Link>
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
