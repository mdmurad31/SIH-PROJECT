
// @/app/auction/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Gavel, PlusCircle, Timer, Weight, Tag } from 'lucide-react';
import Image from 'next/image';
import LoadingScreen from '@/components/LoadingScreen';
import AnimatedList from '@/components/AnimatedList';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type Auction = {
  id: string;
  title: string;
  wasteType: string;
  quantity: string;
  currentBid: number;
  timeLeft: string;
  seller: string;
  imageId: string;
};

const initialAuctions: Auction[] = [
  { id: '1', title: 'Bulk Cardboard Scrap', wasteType: 'Dry Waste', quantity: '500 kg', currentBid: 8000, timeLeft: '2 days', seller: 'Sunrise Apartments', imageId: 'auction-cardboard' },
  { id: '2', title: 'Used PET Bottles', wasteType: 'Dry Waste', quantity: '250 kg', currentBid: 4500, timeLeft: '1 day', seller: 'Global Tech Park', imageId: 'auction-plastic-bottles' },
  { id: '3', title: 'Scrap Metal (Mixed)', wasteType: 'Dry Waste', quantity: '1 ton', currentBid: 22000, timeLeft: '3 days', seller: 'City Industrial Estate', imageId: 'auction-scrap-metal' },
  { id: '4', title: 'E-Waste Lot (Computers, Printers)', wasteType: 'E-Waste', quantity: '120 units', currentBid: 15000, timeLeft: '5 days', seller: 'Pune University', imageId: 'auction-e-waste' },
];

function PlaceBidDialog({ auction }: { auction: Auction }) {
    return (
        <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
                <DialogTitle>Place a Bid</DialogTitle>
                <DialogDescription>
                    You are bidding on "{auction.title}". The current bid is {auction.currentBid.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}.
                </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
                <div className="space-y-2">
                    <Label htmlFor="bid-amount">Your Bid (₹)</Label>
                    <Input id="bid-amount" type="number" placeholder={`e.g., ₹${auction.currentBid + 100}`} />
                </div>
            </div>
            <DialogFooter>
                <Button>Submit Bid</Button>
            </DialogFooter>
        </DialogContent>
    );
}

const AuctionItem = ({ item }: { item: Auction }) => {
    const auction = item;
    const image = PlaceHolderImages.find(img => img.id === auction.imageId);
    return (
        <Card className="hover:shadow-xl transition-shadow">
             {image && (
                <div className="relative h-48 w-full">
                    <Image src={image.imageUrl} alt={auction.title} fill className="rounded-t-lg object-cover" data-ai-hint={image.imageHint} />
                </div>
            )}
            <CardHeader>
                <CardTitle>{auction.title}</CardTitle>
                <CardDescription>Sold by: {auction.seller}</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                    <Tag className="text-muted-foreground" />
                    <span>{auction.wasteType}</span>
                </div>
                <div className="flex items-center gap-2">
                    <Weight className="text-muted-foreground" />
                    <span>{auction.quantity}</span>
                </div>
                 <div className="flex items-center gap-2">
                    <Timer className="text-muted-foreground" />
                    <span>{auction.timeLeft} left</span>
                </div>
            </CardContent>
            <CardFooter className="flex justify-between items-center">
                 <div>
                    <p className="text-xs text-muted-foreground">Current Bid</p>
                    <p className="text-xl font-bold text-primary">{auction.currentBid.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}</p>
                </div>
                <Dialog>
                    <DialogTrigger asChild>
                        <Button>Place Bid</Button>
                    </DialogTrigger>
                    <PlaceBidDialog auction={auction} />
                </Dialog>
            </CardFooter>
        </Card>
    )
}

function CreateAuctionDialog() {
    return (
        <DialogContent className="sm:max-w-[480px]">
            <DialogHeader>
                <DialogTitle>Create New Auction</DialogTitle>
                <DialogDescription>
                    List your bulk segregated waste for recyclers to bid on.
                </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
                 <div className="space-y-2">
                    <Label htmlFor="waste-title">Auction Title</Label>
                    <Input id="waste-title" placeholder="e.g., Bulk Cardboard Scrap" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="waste-type">Waste Type</Label>
                        <Select>
                            <SelectTrigger id="waste-type">
                                <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="dry">Dry Waste</SelectItem>
                                <SelectItem value="ewaste">E-Waste</SelectItem>
                                <SelectItem value="metal">Metal</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="waste-quantity">Quantity</Label>
                        <Input id="waste-quantity" placeholder="e.g., 500 kg" />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <Label htmlFor="start-bid">Starting Bid (₹)</Label>
                        <Input id="start-bid" type="number" placeholder="e.g., 5000" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="duration">Auction Duration</Label>
                         <Select>
                            <SelectTrigger id="duration">
                                <SelectValue placeholder="Select duration" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="1">1 Day</SelectItem>
                                <SelectItem value="3">3 Days</SelectItem>
                                <SelectItem value="7">7 Days</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="waste-photo">Upload Photo</Label>
                    <Input id="waste-photo" type="file" accept="image/*" />
                </div>
            </div>
            <DialogFooter>
                <Button>Start Auction</Button>
            </DialogFooter>
        </DialogContent>
    );
}

export default function AuctionPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [auctions, setAuctions] = useState(initialAuctions);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="container mx-auto p-4 md:p-8">
      <header className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="text-center sm:text-left">
            <h1 className="font-headline text-4xl font-bold text-primary flex items-center justify-center sm:justify-start gap-3">
              <Gavel className="size-10" />
              Auction Platform
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
              A marketplace for bulk recyclable waste.
            </p>
        </div>
        <Dialog>
            <DialogTrigger asChild>
                <Button className="w-full sm:w-auto">
                    <PlusCircle className="mr-2" /> Create Auction
                </Button>
            </DialogTrigger>
            <CreateAuctionDialog />
        </Dialog>
      </header>

       <AnimatedList
          items={auctions}
          renderItem={AuctionItem}
          itemClassName="w-full"
          listClassName="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          showGradients={false}
          className="h-auto"
        />
    </div>
  );
}
