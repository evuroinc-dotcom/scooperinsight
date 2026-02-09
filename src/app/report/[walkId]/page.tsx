
'use client';

import { Suspense } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import Header from '@/components/app/header';
import Footer from '@/components/app/footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PetDashboard } from '@/components/PetDashboard';

function ReportPageContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const petId = params.walkId as string;
  const plan = searchParams.get('plan') || 'free';

  // The mock API uses the deviceId to determine the plan
  const deviceId = plan === 'pro' ? 'SL-TEST-pro' : 'SL-TEST-free';

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 text-foreground font-body">
      <Header />
      <main className="flex-grow max-w-5xl mx-auto px-6 py-8 w-full">
        <Card>
            <CardHeader>
                <CardTitle>ScooperInsight Dashboard</CardTitle>
                <CardDescription>This component-based dashboard is driven by a mock API client.</CardDescription>
            </CardHeader>
            <CardContent>
                <PetDashboard petId={petId} deviceId={deviceId} />
            </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}

export default function ReportPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ReportPageContent />
    </Suspense>
  );
}
