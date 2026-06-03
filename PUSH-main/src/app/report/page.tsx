
// @/app/report/page.tsx
'use client';

import { useState, useEffect, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { submitComplaint } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { AlertCircle, Send, Mic, MapPin, CheckCircle } from 'lucide-react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { Loader } from '@/components/ui/loader';
import LoadingScreen from '@/components/LoadingScreen';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader /> : <Send className="mr-2 h-4 w-4" />}
      Submit Report
    </Button>
  );
}

const initialState = {
  message: null,
  error: null,
};

export default function ReportPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [state, formAction] = useActionState(submitComplaint, initialState);
  const [preview, setPreview] = useState<string | null>(null);
  const [location, setLocation] = useState<string>('');
  const [isLocating, setIsLocating] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500); // Show loading screen for 1.5 seconds

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (state.message) {
      toast({
        title: 'Report Submitted',
        description: state.message,
        action: <CheckCircle className="text-green-500" />,
      });
    }
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Submission Failed',
        description: state.error,
      });
    }
  }, [state, toast]);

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

  const handleGetLocation = () => {
    setIsLocating(true);
    // Simulate getting location
    setTimeout(() => {
      setLocation('18.5204° N, 73.8567° E (Geotagged)');
      setIsLocating(false);
    }, 1000);
  };
  
  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="container mx-auto p-4 md:p-8">
      <header className="mb-8 text-center">
        <h1 className="font-headline text-4xl font-bold text-primary flex items-center justify-center gap-2">
          <AlertCircle className="size-10" />
          Report an Issue
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Help us keep your city clean. Report overflowing bins, illegal dumping, and more.
        </p>
      </header>

      <Card className="max-w-2xl mx-auto">
        <form action={formAction}>
          <CardHeader>
            <CardTitle>New Complaint</CardTitle>
            <CardDescription>
              Fill in the details below. Your report will be sent to the local ward officer.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="issue-description">Issue Description</Label>
              <div className="relative">
                <Textarea
                  id="issue-description"
                  name="description"
                  placeholder="e.g., The community bin near the park has been overflowing for two days."
                  rows={4}
                  required
                />
                <Button variant="ghost" size="icon" className="absolute bottom-2 right-2" type="button">
                  <Mic className="size-4" />
                  <span className="sr-only">Use voice input</span>
                </Button>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="issue-photo">Upload Photo</Label>
              <Input id="issue-photo" name="photo" type="file" accept="image/*" required onChange={handleFileChange} />
              {preview && (
                <div className="mt-4">
                  <Image
                    src={preview}
                    alt="Issue preview"
                    width={500}
                    height={300}
                    className="aspect-video w-full rounded-md border object-cover"
                  />
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="issue-location">Location</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="issue-location"
                  name="location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Enter address or use geotag"
                  required
                />
                <Button type="button" variant="outline" onClick={handleGetLocation} disabled={isLocating}>
                  {isLocating ? <Loader /> : <MapPin className="size-4" />}
                </Button>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
