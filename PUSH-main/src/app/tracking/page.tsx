
'use client';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Truck, Clock, CheckCircle } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import LoadingScreen from '@/components/LoadingScreen';

export default function TrackingPage() {
  const [isLoading, setIsLoading] = useState(true);
  const mapImage = PlaceHolderImages.find((img) => img.id === 'truck-tracking-map');

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500); // Show loading screen for 1.5 seconds

    return () => clearTimeout(timer);
  }, []);

  const trucks = [
    {
      id: 'MH-01-AB-1234',
      status: 'On Route',
      eta: '15 mins',
      variant: 'default',
      icon: <Truck className="text-primary" />,
      position: { top: '30%', left: '40%' },
    },
    {
      id: 'MH-04-CD-5678',
      status: 'Collecting',
      eta: 'At Location',
      variant: 'secondary',
      icon: <CheckCircle className="text-green-600" />,
      position: { top: '55%', left: '65%' },
    },
    {
      id: 'MH-12-EF-9012',
      status: 'Delayed',
      eta: '30 mins',
      variant: 'destructive',
      icon: <Clock className="text-red-500" />,
      position: { top: '70%', left: '20%' },
    },
  ];

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="container mx-auto p-4 md:p-8">
      <header className="mb-8 text-center">
        <h1 className="font-headline text-4xl font-bold text-primary">Live Truck Tracking</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Real-time status of waste collection vehicles in your area.
        </p>
      </header>

      <div className="relative h-[calc(100vh-20rem)] w-full">
        {mapImage && (
          <Image
            src={mapImage.imageUrl}
            alt={mapImage.description}
            fill
            className="object-cover rounded-lg"
            data-ai-hint={mapImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-background/30 rounded-lg" />

        {trucks.map((truck) => (
          <div
            key={truck.id}
            className="absolute -translate-x-1/2 -translate-y-1/2 transform"
            style={{ top: truck.position.top, left: truck.position.left }}
          >
            <Card className="w-64 animate-pulse rounded-full border-4 border-primary/50 bg-card/80 p-2 shadow-2xl backdrop-blur-sm hover:animate-none">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  {truck.icon}
                </div>
                <div>
                  <p className="font-bold">{truck.id}</p>
                  <div className="flex items-center gap-2">
                    <Badge variant={truck.variant}>{truck.status}</Badge>
                    <p className="text-xs text-muted-foreground">{truck.eta}</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        ))}
      </div>
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {trucks.map((truck) => (
          <Card key={truck.id} className="w-full">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{truck.id}</CardTitle>
              {truck.icon}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{truck.status}</div>
              <p className="text-xs text-muted-foreground">ETA: {truck.eta}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
