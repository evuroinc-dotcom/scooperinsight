
'use client';

import React, { useState } from 'react';
import Header from '@/components/app/header';
import Footer from '@/components/app/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PetDashboard } from '@/components/PetDashboard';
import { Calendar as CalendarIcon } from "lucide-react"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

export default function EnhancedReportPage() {
  const [reportId, setReportId] = useState('');
  const [date, setDate] = useState<Date>();
  const [reportData, setReportData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleFetchReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportId || !date) return;

    setIsLoading(true);
    // Simulate fetching the report. In a real app, this would be an API call.
    setTimeout(() => {
      // For the demo, we'll just set some mock data and use the PetDashboard.
      // We'll use the reportId to determine which plan to show.
      const deviceId = reportId.toUpperCase().includes('PRO') ? 'SL-TEST-PRO' : 'SL-TEST-PLUS';
      setReportData({
        petId: 'pet_123',
        deviceId: deviceId
      });
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="flex flex-col min-h-screen text-foreground font-body">
      <Header />
      <main className="flex-grow flex flex-col items-center justify-center p-6 bg-secondary/20">
        {!reportData ? (
          <Card className="w-full max-w-lg animate-fade-in">
            <CardHeader className="text-center">
              <CardTitle>Enhanced Wellness Report</CardTitle>
              <CardDescription>Enter your report ID and date to view detailed AI insights.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleFetchReport} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="reportId">Report ID</Label>
                  <Input 
                    id="reportId"
                    placeholder="e.g., WALK-PRO-123"
                    value={reportId}
                    onChange={(e) => setReportId(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Date of Report</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={"outline"}
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !date && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP") : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <Button type="submit" className="w-full" disabled={isLoading || !reportId || !date}>
                  {isLoading ? 'Fetching Report...' : 'View Report'}
                </Button>
              </form>
            </CardContent>
          </Card>
        ) : (
          <Card className="w-full max-w-5xl animate-fade-in">
            <CardContent className="p-6">
               <Button variant="outline" onClick={() => setReportData(null)} className="mb-4">Back to Lookup</Button>
               <PetDashboard petId={reportData.petId} deviceId={reportData.deviceId} />
            </CardContent>
          </Card>
        )}
      </main>
      <Footer />
    </div>
  );
}
