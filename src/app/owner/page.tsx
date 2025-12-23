'use client';

import React, { useState } from 'react';
import Header from '@/components/app/header';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Building, Calendar as CalendarIcon, Clock, Globe, CreditCard, User, Dog } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import Footer from '@/components/app/footer';
import { useAuth, useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, addDoc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';


export default function OwnerPortalPage() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const [date, setDate] = useState<Date | undefined>(new Date());
  const [jobDate, setJobDate] = useState<Date | undefined>();
  const [isSubscribed, setIsSubscribed] = useState(true);
  const [jobDescription, setJobDescription] = useState('');
  const [jobTime, setJobTime] = useState('');
  const [jobTimezone, setJobTimezone] = useState('');
  const [conciergeService, setConciergeService] = useState('none');
  const [isPosting, setIsPosting] = useState(false);

  const walksQuery = useMemoFirebase(() => {
    if (!user) return null;
    return collection(firestore, `users/${user.uid}/walks`);
  }, [firestore, user]);

  const { data: walks, isLoading: isLoadingWalks } = useCollection(walksQuery);

  const timeSlots = Array.from({ length: 48 }, (_, i) => {
    const hours = Math.floor(i / 2);
    const minutes = i % 2 === 0 ? '00' : '30';
    return `${String(hours).padStart(2, '0')}:${minutes}`;
  });

  const handlePostJob = async () => {
    if (!user) {
      toast({ title: "Error", description: "You must be logged in to post a job.", variant: "destructive" });
      return;
    }
    if (!jobDescription || !jobDate || !jobTime) {
      toast({ title: "Error", description: "Please fill all required fields.", variant: "destructive" });
      return;
    }

    setIsPosting(true);
    try {
      await addDoc(collection(firestore, `users/${user.uid}/walks`), {
        description: jobDescription,
        date: format(jobDate, 'yyyy-MM-dd'),
        time: jobTime,
        timezone: jobTimezone,
        conciergeService: conciergeService,
        petName: 'Max',
        status: 'Posted',
        postedAt: new Date(),
      });
      toast({ title: "Success", description: "Your job has been posted." });
      setJobDescription('');
      setJobDate(undefined);
      setJobTime('');
      setJobTimezone('');
      setConciergeService('none');
    } catch (error) {
      console.error("Error posting job:", error);
      toast({ title: "Error", description: "Failed to post job. Please try again.", variant: "destructive" });
    } finally {
      setIsPosting(false);
    }
  };
  
  if (isUserLoading) {
    return (
      <div className="flex flex-col min-h-screen items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  if (!user) {
    router.push('/login');
    return null;
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 text-foreground font-body">
      <Header />
      <main className="flex-grow max-w-4xl mx-auto px-6 py-8 w-full">
        <div className="mb-8">
          <Button asChild variant="outline">
            <Link href="/">
              <ArrowLeft className="mr-2" />
              Back to Demo
            </Link>
          </Button>
        </div>
        <div className="text-center mb-8">
            <h1 className="text-4xl font-extrabold text-foreground mb-2 font-headline tracking-tight">Owner Portal</h1>
            <p className="text-xl text-muted-foreground">Manage your pet's schedule and book walks.</p>
        </div>
        
        <Card>
            <CardContent className="p-6">
                <Tabs defaultValue="schedule">
                    <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="schedule">Schedule</TabsTrigger>
                        <TabsTrigger value="post-job">Post a Job</TabsTrigger>
                        <TabsTrigger value="account">Account</TabsTrigger>
                    </TabsList>
                    <TabsContent value="schedule" className="mt-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Walk Schedule</CardTitle>
                                <CardDescription>View upcoming and past walks for Max.</CardDescription>
                            </CardHeader>
                            <CardContent>
                               <Table>
                                  <TableHeader>
                                    <TableRow>
                                      <TableHead>Date</TableHead>
                                      <TableHead><Dog className="inline-block mr-1" /> Pet</TableHead>
                                      <TableHead><Clock className="inline-block mr-1" /> Time</TableHead>
                                      <TableHead>Description</TableHead>
                                      <TableHead className="text-right">Status</TableHead>
                                    </TableRow>
                                  </TableHeader>
                                  <TableBody>
                                    {isLoadingWalks ? (
                                      <TableRow><TableCell colSpan={5} className="text-center">Loading walks...</TableCell></TableRow>
                                    ) : walks && walks.length > 0 ? (
                                      walks.map((walk: any) => (
                                        <TableRow key={walk.id}>
                                          <TableCell className="font-medium">{walk.date}</TableCell>
                                          <TableCell>{walk.petName}</TableCell>
                                          <TableCell>{walk.time}</TableCell>
                                          <TableCell>{walk.description}</TableCell>
                                          <TableCell className="text-right">
                                            <Badge variant={walk.status === 'Completed' ? 'default' : 'secondary'} className="bg-success text-success-foreground">{walk.status}</Badge>
                                          </TableCell>
                                        </TableRow>
                                      ))
                                    ) : (
                                       <TableRow><TableCell colSpan={5} className="text-center">No walks scheduled.</TableCell></TableRow>
                                    )}
                                  </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    </TabsContent>
                    <TabsContent value="post-job" className="mt-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Post a New Job</CardTitle>
                                <CardDescription>Fill out the details below to find a walker for Max.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <Textarea 
                                      value={jobDescription}
                                      onChange={(e) => setJobDescription(e.target.value)}
                                      placeholder="Describe the job... e.g., 'Need someone to walk Max twice a day.'" />
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button
                                            variant={"outline"}
                                            className={cn(
                                                "w-full justify-start text-left font-normal",
                                                !jobDate && "text-muted-foreground"
                                            )}
                                            >
                                            <CalendarIcon className="mr-2 h-4 w-4" />
                                            {jobDate ? format(jobDate, "PPP") : <span>Pick a date</span>}
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0">
                                            <Calendar
                                            mode="single"
                                            selected={jobDate}
                                            onSelect={setJobDate}
                                            initialFocus
                                            />
                                        </PopoverContent>
                                    </Popover>

                                    <Select value={jobTime} onValueChange={setJobTime}>
                                        <SelectTrigger className="w-full">
                                            <Clock className="mr-2 h-4 w-4" />
                                            <SelectValue placeholder="Select time" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {timeSlots.map(time => (
                                            <SelectItem key={time} value={time}>{time}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>

                                    <Select value={jobTimezone} onValueChange={setJobTimezone}>
                                        <SelectTrigger className="w-full">
                                            <Globe className="mr-2 h-4 w-4" />
                                            <SelectValue placeholder="Timezone" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="est">EST</SelectItem>
                                            <SelectItem value="pst">PST</SelectItem>
                                            <SelectItem value="mst">Mountain Time</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                  <Label htmlFor="concierge-select">Concierge Service Integration</Label>
                                  <Select value={conciergeService} onValueChange={setConciergeService}>
                                    <SelectTrigger id="concierge-select">
                                      <Building className="mr-2" />
                                      <SelectValue placeholder="Select a concierge service..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="none">None</SelectItem>
                                      <SelectItem value="alfred">Alfred</SelectItem>
                                      <SelectItem value="amenify">Amenify</SelectItem>
                                      <SelectItem value="carson">Carson</SelectItem>
                                      <SelectItem value="livunltd">LIVunLtd</SelectItem>
                                    </SelectContent>
                                  </Select>
                                   <p className="text-xs text-muted-foreground">
                                      Only available if your property management has contracted with EvuroPet Evurodogwalk™.
                                    </p>
                                </div>

                                <Button onClick={handlePostJob} disabled={isPosting} className="w-full bg-primary hover:bg-primary/90">
                                  {isPosting ? 'Posting...' : 'Post Job'}
                                </Button>
                            </CardContent>
                        </Card>
                    </TabsContent>
                    <TabsContent value="account" className="mt-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Account Settings</CardTitle>
                                <CardDescription>Manage your subscription and notification settings.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                               <div className="flex items-center space-x-4 rounded-lg border p-4">
                                  <User className="h-6 w-6" />
                                  <div className="flex-1 space-y-1">
                                    <p className="text-sm font-medium leading-none">
                                      Logged In
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                      You are logged in anonymously.
                                    </p>
                                  </div>
                                  <Button variant="outline" onClick={() => auth.signOut()}>Logout</Button>
                                </div>
                                <div className="flex items-center justify-between rounded-lg border p-4">
                                    <div className="space-y-0.5">
                                        <Label className="text-base">Email Notifications</Label>
                                        <p className="text-sm text-muted-foreground">Receive updates about your pet's activity.</p>
                                    </div>
                                    <Switch />
                                </div>
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="text-xl flex items-center"><CreditCard className="mr-2"/>Subscription</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        {isSubscribed ? (
                                            <div className="space-y-4">
                                                <p className="text-muted-foreground">You are currently subscribed to EvuroPet services.</p>
                                                <Button variant="destructive" onClick={() => setIsSubscribed(false)}>Unsubscribe</Button>
                                                <p className="text-xs text-muted-foreground">You can resubscribe at any time.</p>
                                            </div>
                                        ) : (
                                            <div className="space-y-4">
                                                <p className="text-muted-foreground">You are currently unsubscribed.</p>
                                                <Button onClick={() => setIsSubscribed(true)}>Subscribe Now</Button>
                                            </div>
                                        )}
                                    </CardContent>
                                </Card>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
