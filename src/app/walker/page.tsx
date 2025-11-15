
'use client';

import React from 'react';
import Header from '@/components/app/header';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Dog, Clock, Footprints, Mail } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

const walkHistory = [
  {
    id: 1,
    date: 'July 21, 2024',
    dogName: 'Max',
    duration: '30 min',
    distance: '1.5 miles',
    status: 'Completed',
  },
  {
    id: 2,
    date: 'July 20, 2024',
    dogName: 'Max',
    duration: '45 min',
    distance: '2.1 miles',
    status: 'Completed',
  },
  {
    id: 3,
    date: 'July 19, 2024',
    dogName: 'Max',
    duration: '25 min',
    distance: '1.2 miles',
    status: 'Completed',
  },
    {
    id: 4,
    date: 'July 18, 2024',
    dogName: 'Max',
    duration: '35 min',
    distance: '1.8 miles',
    status: 'Completed',
  },
];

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


export default function DogWalkerPage() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 text-foreground font-body">
      <Header />
      <main className="flex-grow max-w-6xl mx-auto px-6 py-8 w-full">
        <div className="mb-8">
          <Button asChild variant="outline">
            <Link href="/">
              <ArrowLeft className="mr-2" />
              Back to Demo
            </Link>
          </Button>
        </div>
        <div className="text-center mb-8">
            <h1 className="text-4xl font-extrabold text-foreground mb-2 font-headline tracking-tight">Dog Walker Dashboard</h1>
            <p className="text-xl text-muted-foreground">Manage your schedule and view walk history.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-1 space-y-8">
             <Card>
                <CardHeader>
                    <CardTitle>Schedule Walks</CardTitle>
                    <CardDescription>Select a date to view or schedule walks.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        className="rounded-md border"
                    />
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Walker Login</CardTitle>
                    <CardDescription>Sign in with your social account.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                    <Button className="w-full" variant="outline"><FacebookIcon className="mr-2" />Login with Facebook</Button>
                    <Button className="w-full" variant="outline"><TikTokIcon className="mr-2" />Login with TikTok</Button>
                    <Button className="w-full" variant="outline"><Mail className="mr-2" />Login with Gmail</Button>
                </CardContent>
            </Card>
          </div>
          <div className="md:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Walk History</CardTitle>
                <CardDescription>A log of all your past walks with Max.</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead><Dog className="inline-block mr-1" /> Dog</TableHead>
                      <TableHead><Clock className="inline-block mr-1" /> Duration</TableHead>
                      <TableHead><Footprints className="inline-block mr-1" /> Distance</TableHead>
                      <TableHead className="text-right">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {walkHistory.map((walk) => (
                      <TableRow key={walk.id}>
                        <TableCell className="font-medium">{walk.date}</TableCell>
                        <TableCell>{walk.dogName}</TableCell>
                        <TableCell>{walk.duration}</TableCell>
                        <TableCell>{walk.distance}</TableCell>
                        <TableCell className="text-right">
                          <Badge variant={walk.status === 'Completed' ? 'default' : 'secondary'} className="bg-success text-success-foreground">{walk.status}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <footer className="text-center text-muted-foreground text-sm p-4 border-t">
        <div className="flex justify-center items-center space-x-4">
          <span>© 2025 EVURO</span>
          <span className="text-gray-400">|</span>
          <Link href="/" className="hover:text-primary transition-colors">Owner View</Link>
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

    