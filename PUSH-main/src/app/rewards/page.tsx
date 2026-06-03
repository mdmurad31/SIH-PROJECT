// @/app/rewards/page.tsx
'use client';

import { useState, useActionState, useEffect, useRef, useTransition } from 'react';
import { useFormStatus } from 'react-dom';
import { getRewardPoints, RewardState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Award, Upload, Gift, CheckCircle } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useToast } from '@/hooks/use-toast';
import AnimatedList from '@/components/AnimatedList';
import { Loader } from '@/components/ui/loader';
import { cn } from '@/lib/utils';
import LoadingScreen from '@/components/LoadingScreen';
import { getPoints } from '@/lib/points';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader /> : <Award className="mr-2 h-4 w-4" />}
      Evaluate for Green Points
    </Button>
  );
}

const initialState: RewardState = {
  greenPoints: null,
  wasteType: null,
  quantityEstimate: null,
  error: null,
};

function EarnPointsTab({ onPointsEarned }: { onPointsEarned: () => void }) {
  const [state, formAction] = useActionState(getRewardPoints, initialState);
  const [preview, setPreview] = useState<string | null>(null);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Evaluation Failed',
        description: state.error,
      });
    }
    if (state.greenPoints !== null) {
      toast({
        title: 'Points Awarded!',
        description: `You've earned ${state.greenPoints} Green Points.`,
        action: <CheckCircle className="text-green-500" />,
      });
      onPointsEarned();
      formRef.current?.reset();
      setPreview(null);
    }
  }, [state, toast, onPointsEarned]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
    }
  };
  
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <form 
          ref={formRef} 
          action={formAction} 
        >
          <CardHeader>
            <CardTitle>Upload Recyclables</CardTitle>
            <CardDescription>Show us your segregated recyclables to earn points.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="recyclable-photo">Photo of Recyclables</Label>
              <Input id="recyclable-photo" name="photo" type="file" accept="image/*" required onChange={handleFileChange} />
            </div>
            {preview && (
              <div className="mt-4">
                <Image src={preview} alt="Recyclable preview" width={500} height={300} className="aspect-video w-full rounded-md border object-cover" />
              </div>
            )}
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>
      
      <div className="flex items-center justify-center">
        {state.greenPoints !== null && state.error === null ? (
          <Card className="w-full border-2 border-accent bg-accent/10">
            <CardHeader>
              <CardTitle className="text-2xl">Points Awarded!</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <p className="text-6xl font-bold text-accent">{state.greenPoints}</p>
                <p className="font-medium text-accent">Green Points</p>
              </div>
              <div className="text-sm">
                <p><span className="font-semibold">Waste Type:</span> {state.wasteType}</p>
                <p><span className="font-semibold">Estimated Quantity:</span> {state.quantityEstimate}</p>
              </div>
            </CardContent>
          </Card>
        ) : (
           <div className="text-center text-muted-foreground">
            <Upload className="mx-auto mb-4 size-12" />
            <p>Your evaluation results will appear here.</p>
            <p className="text-xs mt-2">Upload a photo of your recyclables to get started.</p>
          </div>
        )}
      </div>
    </div>
  );
}

const vouchers = [
  { id: 1, title: '₹50 Off on Electricity Bill', points: 500, imageId: 'reward-voucher-1' },
  { id: 2, title: 'Free Coffee at Local Cafe', points: 250, imageId: 'reward-voucher-2' },
  { id: 3, title: '20% Discount on Groceries', points: 1000, imageId: 'reward-voucher-3' },
];

function VoucherItem({ item, userPoints }: { item: typeof vouchers[0], userPoints: number }) {
    const voucher = item;
    const image = PlaceHolderImages.find(img => img.id === voucher.imageId);
    const canAfford = userPoints >= voucher.points;
    return (
        <Card className="flex flex-col">
        {image && (
            <div className="relative h-40 w-full">
            <Image src={image.imageUrl} alt={voucher.title} fill className="rounded-t-lg object-cover" data-ai-hint={image.imageHint} />
            </div>
        )}
        <CardHeader>
            <CardTitle>{voucher.title}</CardTitle>
        </CardHeader>
        <CardContent className="flex-grow">
            <p className="font-bold text-accent">{voucher.points} Points</p>
        </CardContent>
        <CardFooter>
            <Button className="w-full" disabled={!canAfford}>
            {canAfford ? 'Coming Soon' : 'Out of Stock'}
            </Button>
        </CardFooter>
        </Card>
    );
};

function MyRewardsTab({ userPoints }: { userPoints: number }) {
  return (
    <div className="space-y-8">
      <Card className="bg-gradient-to-r from-primary/10 to-accent/10">
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="text-2xl">Your Rewards Balance</CardTitle>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-4xl font-bold text-accent">{userPoints.toLocaleString()}</p>
              <p className="text-sm font-medium text-accent">Green Points</p>
            </div>
            <Award className="size-12 text-accent" />
          </div>
        </CardHeader>
      </Card>
      
      <h3 className="font-headline text-2xl font-semibold">Redeem Your Points</h3>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatedList
            items={vouchers}
            renderItem={({ item }) => <VoucherItem item={item} userPoints={userPoints} />}
            itemClassName="mb-0"
            listClassName="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            showGradients={false}
        />
      </div>
    </div>
  );
}

export default function RewardsPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [points, setPoints] = useState(0);
  const [activeTab, setActiveTab] = useState('my-rewards');
  const [isPending, startTransition] = useTransition();

  const fetchPoints = async () => {
      const currentPoints = await getPoints();
      setPoints(currentPoints);
  };
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500); // Show loading screen for 1.5 seconds
    
    fetchPoints();

    return () => clearTimeout(timer);
  }, []);

  const handleTabChange = (value: string) => {
    startTransition(() => {
      setActiveTab(value);
    });
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="container mx-auto p-4 md:p-8">
      <header className="mb-8 text-center">
        <h1 className="font-headline text-4xl font-bold text-primary">Rewards Program</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Earn 'Green Points' for your recycling efforts and redeem them for amazing rewards.
        </p>
      </header>

      <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="my-rewards">My Rewards</TabsTrigger>
          <TabsTrigger value="earn-points">Earn Points</TabsTrigger>
        </TabsList>
        <div className={cn("mt-6 min-h-[400px] flex items-center justify-center", !isPending && "hidden")}>
          <Loader />
        </div>
        <div className={cn(isPending && "hidden")}>
            <TabsContent value="my-rewards" className="mt-6">
              {activeTab === 'my-rewards' && <MyRewardsTab userPoints={points} />}
            </TabsContent>
            <TabsContent value="earn-points" className="mt-6">
              {activeTab === 'earn-points' && <EarnPointsTab onPointsEarned={fetchPoints} />}
            </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
