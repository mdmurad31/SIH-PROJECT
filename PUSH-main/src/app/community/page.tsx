
// @/app/community/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Users, Calendar, MapPin, Target, PlusCircle } from 'lucide-react';
import LoadingScreen from '@/components/LoadingScreen';
import AnimatedList from '@/components/AnimatedList';

type CommunityEvent = {
  id: number;
  title: string;
  date: string;
  location: string;
  volunteers: number;
};

const initialEvents: CommunityEvent[] = [
  { id: 1, title: 'Koregaon Park Riverside Cleanup', date: 'Aug 15, 2024', location: 'Mula-Mutha River Bank', volunteers: 25 },
  { id: 2, title: 'Viman Nagar Tree Planting Drive', date: 'Aug 22, 2024', location: 'Symbiosis College Campus', volunteers: 42 },
  { id: 3, title: 'Parvati Hill Plogging Event', date: 'Aug 29, 2024', location: 'Parvati Hill Trail', volunteers: 18 },
];

const EventItem = ({ item }: { item: CommunityEvent }) => (
    <Card className="hover:shadow-lg transition-shadow">
        <CardHeader>
            <CardTitle>{item.title}</CardTitle>
            <CardDescription className="flex items-center gap-4 pt-2">
                <span className="flex items-center gap-2"><Calendar className="size-4" /> {item.date}</span>
                <span className="flex items-center gap-2"><MapPin className="size-4" /> {item.location}</span>
            </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="size-4" />
                <span>{item.volunteers} volunteers have signed up.</span>
            </div>
        </CardContent>
        <CardFooter>
            <Button>View Details & Sign Up</Button>
        </CardFooter>
    </Card>
);


function CreateEventDialog() {
    return (
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Create a New Community Event</DialogTitle>
                <DialogDescription>
                    Organize a cleaning drive or a volunteer event in your area.
                </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
                 <div className="space-y-2">
                    <Label htmlFor="event-title">Event Title</Label>
                    <Input id="event-title" placeholder="e.g., FC Road Cleanup Drive" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="event-date">Date & Time</Label>
                    <Input id="event-date" type="datetime-local" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="event-location">Location</Label>
                    <Input id="event-location" placeholder="Enter the location or meeting point" />
                </div>
            </div>
            <DialogFooter>
                <Button>Schedule Event</Button>
            </DialogFooter>
        </DialogContent>
    )
}

export default function CommunityPage() {
    const [isLoading, setIsLoading] = useState(true);
    const [events, setEvents] = useState(initialEvents);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 1500);
        return () => clearTimeout(timer);
    }, []);

    if (isLoading) {
        return <LoadingScreen />;
    }

    return (
        <div className="container mx-auto p-4 md:p-8">
            <header className="mb-8 text-center">
                <h1 className="font-headline text-4xl font-bold text-primary flex items-center justify-center gap-4">
                    <Users className="size-10" /> Community Hub
                </h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    Join forces with your neighbors to make a real impact.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                     <div className="flex justify-between items-center mb-4">
                        <h2 className="font-headline text-3xl font-semibold">Upcoming Events</h2>
                         <Dialog>
                            <DialogTrigger asChild>
                                 <Button>
                                    <PlusCircle className="mr-2" /> Create Event
                                </Button>
                            </DialogTrigger>
                            <CreateEventDialog />
                        </Dialog>
                    </div>
                    <AnimatedList
                        items={events}
                        renderItem={EventItem}
                        itemClassName="mb-4"
                        className="h-[calc(100vh-22rem)]"
                    />
                </div>

                <div className="space-y-8">
                    <Card className="bg-accent/10 border-accent">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-3">
                                <Target className="text-accent" /> Weekly Challenge
                            </CardTitle>
                            <CardDescription>
                                Let's see how much dry waste we can collectively report this week!
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-3xl font-bold text-accent mb-2">500kg / 1,000kg</p>
                            <Progress value={50} className="mb-4" />
                            <p className="text-sm font-semibold">Reward: +50 Bonus Green Points for all participants.</p>
                        </CardContent>
                        <CardFooter>
                            <Button variant="default">Contribute Now</Button>
                        </CardFooter>
                    </Card>
                     <Card>
                        <CardHeader>
                            <CardTitle>Your Contributions</CardTitle>
                            <CardDescription>
                                Track your personal impact on community goals.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             <div>
                                <div className="flex justify-between text-sm font-medium mb-1">
                                    <span>Events Attended</span>
                                    <span>3</span>
                                </div>
                                 <Progress value={60} />
                            </div>
                             <div>
                                 <div className="flex justify-between text-sm font-medium mb-1">
                                    <span>Photos Uploaded</span>
                                    <span>12</span>
                                </div>
                                 <Progress value={80} />
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
