
// @/app/segregation/page.tsx
'use client';

import { useState, useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import type { SegregationState } from '@/app/actions';
import { getSegregationGuidance } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Recycle, Upload, AlertTriangle, Lightbulb } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { Loader } from '@/components/ui/loader';
import LoadingScreen from '@/components/LoadingScreen';


function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader /> : <Recycle className="mr-2 h-4 w-4" />}
      Analyze Waste
    </Button>
  );
}

const initialState: SegregationState = {
  binType: null,
  reasoning: null,
  error: null,
};

export default function SegregationPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [state, formAction] = useActionState(getSegregationGuidance, initialState);
  const [preview, setPreview] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: state.error,
      });
    }
  }, [state, toast]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500); // Show loading screen for 1.5 seconds

    return () => clearTimeout(timer);
  }, []);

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

  const getBinStyling = (binType: string | null) => {
    switch (binType?.toLowerCase()) {
      case 'wet':
        return 'bg-green-500/10 border-green-500 text-green-700';
      case 'dry':
        return 'bg-blue-500/10 border-blue-500 text-blue-700';
      case 'e-waste':
        return 'bg-orange-500/10 border-orange-500 text-orange-700';
      case 'hazardous':
        return 'bg-red-500/10 border-red-500 text-red-700';
      default:
        return 'bg-muted border-muted-foreground';
    }
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="container mx-auto p-4 md:p-8">
      <header className="mb-8 text-center">
        <h1 className="font-headline text-4xl font-bold text-primary">AI Waste Segregation Guide</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Upload a photo of your waste, and our AI will tell you where it goes.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <form action={formAction}>
            <CardHeader>
              <CardTitle>Upload Waste Photo</CardTitle>
              <CardDescription>Select an image file from your device.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="waste-photo">Photo</Label>
                <Input id="waste-photo" name="photo" type="file" accept="image/*" required onChange={handleFileChange} />
              </div>
              {preview && (
                <div className="mt-4">
                  <Image
                    src={preview}
                    alt="Waste preview"
                    width={500}
                    height={300}
                    className="aspect-video w-full rounded-md border object-cover"
                  />
                </div>
              )}
            </CardContent>
            <CardFooter>
              <SubmitButton />
            </CardFooter>
          </form>
        </Card>

        <div className="flex items-center justify-center">
          {state.error && !state.binType && (
             <div className="text-center text-muted-foreground">
              <AlertTriangle className="mx-auto mb-4 size-12 text-destructive" />
              <p className="font-semibold">Analysis Failed</p>
              <p>{state.error}</p>
            </div>
          )}

          {state.binType && !state.error && (
            <Card className={cn('w-full border-2 transition-all', getBinStyling(state.binType))}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <span>It goes in the</span>
                  <span className="font-bold">{state.binType} Bin</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start gap-4">
                  <Lightbulb className="mt-1 size-5 shrink-0" />
                  <div>
                    <h3 className="font-semibold">Reasoning:</h3>
                    <p>{state.reasoning}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {!state.error && !state.binType && (
            <div className="text-center text-muted-foreground">
              <Upload className="mx-auto mb-4 size-12" />
              <p>Your analysis results will appear here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
