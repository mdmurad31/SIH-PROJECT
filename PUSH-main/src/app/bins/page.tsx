
// @/app/bins/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { MapPin, Search, Navigation, PlusCircle } from 'lucide-react';
import AnimatedList from '@/components/AnimatedList';
import LoadingScreen from '@/components/LoadingScreen';
import { cn } from '@/lib/utils';

type Bin = {
  name: string;
  distance: string;
  address: string;
  types: string[];
};

const initialBins: Bin[] = [
  {
    name: 'Shivaji Nagar Market Bin',
    distance: '250m',
    address: 'Near Main Gate, Shivaji Nagar',
    types: ['Wet', 'Dry'],
  },
  {
    name: 'FC Road Collection Point',
    distance: '600m',
    address: 'Opposite Starbucks, FC Road',
    types: ['Dry', 'E-waste'],
  },
  {
    name: 'Koregaon Park Community Bin',
    distance: '1.2km',
    address: 'Lane 7, near German Bakery',
    types: ['Wet', 'Dry', 'Hazardous'],
  },
  {
    name: 'Aundh E-waste Dropoff',
    distance: '3.5km',
    address: 'Aundh IT Park, Gate 3',
    types: ['E-waste'],
  },
   {
    name: 'Deccan Gymkhana Bin',
    distance: '4.1km',
    address: 'Near P. L. Deshpande Garden',
    types: ['Wet', 'Dry'],
  },
];

const WASTE_TYPES = ['Wet', 'Dry', 'E-waste', 'Hazardous'];

const BinItem = ({ item }: { item: Bin }) => {
  const bin = item;
  const getBadgeVariant = (type: string): "default" | "secondary" | "destructive" | "outline" => {
    switch (type.toLowerCase()) {
      case 'wet':
        return 'default'; // Blue
      case 'dry':
        return 'secondary'; // Muted
      case 'e-waste':
        return 'outline'; // Accent (Orange)
      case 'hazardous':
        return 'destructive'; // Red
      default:
        return 'secondary';
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>{bin.name}</span>
          <span className="text-sm font-medium text-muted-foreground">{bin.distance}</span>
        </CardTitle>
        <CardDescription className="flex items-center gap-2 pt-1">
          <MapPin className="size-4 shrink-0" />
          <span>{bin.address}</span>
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap items-center justify-between gap-2">
         <div className="flex flex-wrap gap-2">
          {bin.types.map((type) => (
            <Badge key={type} variant={getBadgeVariant(type)}>
              {type}
            </Badge>
          ))}
        </div>
        <Button size="sm" variant="ghost">
            <Navigation className="mr-2 size-4" />
            Directions
        </Button>
      </CardContent>
    </Card>
  );
};


export default function BinsPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [allBins, setAllBins] = useState<Bin[]>(initialBins);
  const [filteredBins, setFilteredBins] = useState<Bin[]>(allBins);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newBinName, setNewBinName] = useState('');
  const [newBinAddress, setNewBinAddress] = useState('');
  const [newBinTypes, setNewBinTypes] = useState<string[]>([]);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  useEffect(() => {
    const lowercasedFilter = searchTerm.toLowerCase();
    const filteredData = allBins.filter((item) => {
      const matchesSearchTerm =
        item.name.toLowerCase().includes(lowercasedFilter) ||
        item.address.toLowerCase().includes(lowercasedFilter);

      const matchesFilters =
        activeFilters.length === 0 ||
        activeFilters.every((filter) => item.types.includes(filter));

      return matchesSearchTerm && matchesFilters;
    });
    setFilteredBins(filteredData);
  }, [searchTerm, allBins, activeFilters]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500); // Show loading screen for 1.5 seconds

    return () => clearTimeout(timer);
  }, []);

  const handleAddBin = () => {
    if (!newBinName || !newBinAddress || newBinTypes.length === 0) {
      alert('Please fill out all fields and select at least one waste type.');
      return;
    }
    const newBin: Bin = {
      name: newBinName,
      address: newBinAddress,
      types: newBinTypes,
      distance: 'Just now', 
    };
    setAllBins([newBin, ...allBins]);
    setIsDialogOpen(false);
    setNewBinName('');
    setNewBinAddress('');
    setNewBinTypes([]);
  };

  const handleCheckboxChange = (type: string) => {
    setNewBinTypes(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };
  
   const toggleFilter = (type: string) => {
    setActiveFilters((prev) =>
      prev.includes(type) ? prev.filter((f) => f !== type) : [...prev, type]
    );
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="flex h-full flex-col p-4 md:p-8">
      <header className="mb-8 flex-shrink-0 text-center">
        <h1 className="font-headline text-4xl font-bold text-primary">Find Nearby Bins</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Locate public dustbins and waste collection points in your vicinity.
        </p>
      </header>

      <div className="mx-auto w-full max-w-4xl flex-1">
        <div className="mb-4 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input 
                    placeholder="Search by name or address..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10"
                />
              </div>
              <Button onClick={() => setIsDialogOpen(true)} className="whitespace-nowrap">
                <PlusCircle className="mr-2 size-4" /> Add Bin
              </Button>
            </div>
            <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Filter by type:</span>
                {WASTE_TYPES.map(type => (
                    <Button 
                        key={type}
                        variant={activeFilters.includes(type) ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => toggleFilter(type)}
                    >
                        {type}
                    </Button>
                ))}
            </div>
        </div>
        
        {filteredBins.length > 0 ? (
          <AnimatedList
            items={filteredBins}
            renderItem={BinItem}
            itemClassName='mb-4'
            className="h-[calc(100vh-22rem)]"
          />
        ) : (
          <div className="py-10 text-center text-muted-foreground">
            <p>No bins found matching your criteria.</p>
          </div>
        )}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add a New Bin</DialogTitle>
            <DialogDescription>
              Help the community by adding new public bin locations. Fill out the details below.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <Input id="name" value={newBinName} onChange={e => setNewBinName(e.target.value)} className="col-span-3" placeholder="e.g., Koregaon Park Lane 5 Bin" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="address" className="text-right">
                Address
              </Label>
              <Input id="address" value={newBinAddress} onChange={e => setNewBinAddress(e.target.value)} className="col-span-3" placeholder="Full address or nearest landmark" />
            </div>
             <div className="grid grid-cols-4 items-start gap-4">
              <Label className="text-right pt-2">
                Waste Types
              </Label>
              <div className="col-span-3 grid grid-cols-2 gap-4">
                {WASTE_TYPES.map(type => (
                  <div key={type} className="flex items-center space-x-2">
                    <Checkbox
                      id={`type-${type}`}
                      checked={newBinTypes.includes(type)}
                      onCheckedChange={() => handleCheckboxChange(type)}
                    />
                    <Label
                      htmlFor={`type-${type}`}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      {type}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button onClick={handleAddBin}>Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
