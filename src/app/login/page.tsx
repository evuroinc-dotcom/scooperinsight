
'use client';

import React from 'react';
import Header from '@/components/app/header';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Footer from '@/components/app/footer';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate a successful login API call to POST /auth/login
    // In a real app, you'd handle the JWT response and user roles.
    toast({
      title: "Login Successful",
      description: "Redirecting to your portal...",
    });
    // Based on the role from the API, redirect to the correct portal.
    // For this demo, we'll assume an OWNER role.
    router.push('/owner');
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 text-foreground font-body">
      <Header />
      <main className="flex-grow flex items-center justify-center w-full px-6">
        <Card className="w-full max-w-md">
            <CardHeader className="text-center">
                <CardTitle className="text-2xl font-bold">Pet Parent Login</CardTitle>
                <CardDescription>Enter your credentials to access your portal.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="owner@example.com" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input id="password" type="password" defaultValue="mypassword" required />
                </div>
                <Button type="submit" className="w-full">Login</Button>
              </form>
              <div className="mt-4 text-center text-sm">
                Don&apos;t have an account?{' '}
                <Link href="/register" className="underline">
                  Sign up
                </Link>
              </div>
               <div className="text-center pt-4">
                  <Button asChild variant="link">
                      <Link href="/">Back to Demo</Link>
                  </Button>
              </div>
            </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
