
// @/app/green-champions/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { CheckCircle, Circle, Loader, MapPin, ShieldCheck, Upload, FileCheck, Truck, Recycle, Trash2, Factory, Mountain } from 'lucide-react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import LoadingScreen from '@/components/LoadingScreen';
import { cn } from '@/lib/utils';

const processSteps = [
  { id: 'generation', title: 'Generation', description: 'Monitor waste generation at source (households, businesses).', icon: <Trash2 className="size-8" />, status: 'Completed' },
  { id: 'segregation', title: 'Segregation', description: 'Ensure waste is correctly segregated into Wet, Dry, and Hazardous.', icon: <Recycle className="size-8" />, status: 'Completed' },
  { id: 'collection', title: 'Collection', description: 'Verify timely and efficient waste collection by municipal workers.', icon: <Truck className="size-8" />, status: 'In Progress' },
  { id: 'transportation', title: 'Transportation', description: 'Track waste transportation to processing facilities.', icon: <Truck className="size-8" />, status: 'Pending' },
  { id: 'treatment', title: 'Treatment', description: 'Confirm waste is being processed correctly (e.g., composting, recycling).', icon: <Factory className="size-8" />, status: 'Pending' },
  { id: 'disposal', title: 'Disposal', description: 'Check for safe and scientific disposal of residual waste at landfills.', icon: <Mountain className="size-8" />, status: 'Pending' },
];

const StatusIcon = ({ status }: { status: string }) => {
    switch (status) {
        case 'Completed':
            return <CheckCircle className="text-green-500" />;
        case 'In Progress':
            return <Loader className="animate-spin text-yellow-500" />;
        default:
            return <Circle className="text-muted-foreground" />;
    }
};

const getStatusBorder = (status: string) => {
    switch (status) {
        case 'Completed':
            return 'border-green-500';
        case 'In Progress':
            return 'border-yellow-500';
        default:
            return 'border-border';
    }
}

function ReportingDialog({ stepTitle }: { stepTitle: string }) {
    const [preview, setPreview] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { toast } = useToast();

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => setPreview(reader.result as string);
            reader.readAsDataURL(file);
        } else {
            setPreview(null);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        toast({
            title: "Report Submitted Successfully",
            description: `Your proof for the "${stepTitle}" stage has been recorded.`,
            action: <CheckCircle className="text-green-500" />,
        });
        setIsSubmitting(false);
        setPreview(null);
        // In a real app, you would close the dialog here.
    };

    return (
        <DialogContent className="sm:max-w-[480px]">
            <form onSubmit={handleSubmit}>
                <DialogHeader>
                    <DialogTitle>Report for: {stepTitle}</DialogTitle>
                    <DialogDescription>
                        Upload a geo-tagged photo as proof for this stage. Add any relevant comments.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="proof-photo">Upload Photo</Label>
                        <Input id="proof-photo" name="photo" type="file" accept="image/*" required onChange={handleFileChange} />
                        {preview && (
                            <div className="mt-4">
                                <Image src={preview} alt="Proof preview" width={500} height={300} className="aspect-video w-full rounded-md border object-cover" />
                            </div>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="comments">Comments (Optional)</Label>
                        <Textarea id="comments" name="comments" placeholder="e.g., Segregation is being followed by 90% of households in this block." />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="location">Location</Label>
                        <div className="flex items-center gap-2">
                            <Input id="location" name="location" defaultValue="18.53° N, 73.85° E (auto-detected)" disabled />
                            <Button type="button" variant="outline" size="icon" disabled><MapPin/></Button>
                        </div>
                    </div>
                </div>
                <DialogFooter>
                    <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? <Loader /> : <FileCheck className="mr-2" />}
                        Submit Proof
                    </Button>
                </DialogFooter>
            </form>
        </DialogContent>
    );
}

export default function GreenChampionsPage() {
    const [isLoading, setIsLoading] = useState(true);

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
                    <ShieldCheck className="size-10" /> Green Champions HQ
                </h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    Monitor the waste lifecycle step-by-step and help ensure compliance.
                </p>
            </header>

            <div className="relative">
                {/* Connecting lines */}
                 <div className="absolute left-8 top-20 h-[calc(100%-6rem)] w-0.5 bg-border -z-10" />

                <div className="space-y-12">
                    {processSteps.map((step, index) => (
                        <div key={step.id} className="flex items-start gap-6">
                            <div className="relative flex flex-col items-center">
                                <div className={cn("flex h-16 w-16 items-center justify-center rounded-full border-4 bg-background", getStatusBorder(step.status))}>
                                    {step.icon}
                                </div>
                            </div>

                            <Card className={cn("w-full transition-all", getStatusBorder(step.status))}>
                                <CardHeader>
                                    <div className="flex items-center justify-between">
                                        <CardTitle>{index + 1}. {step.title}</CardTitle>
                                        <div className="flex items-center gap-2 text-sm font-medium">
                                            <StatusIcon status={step.status} />
                                            <span>{step.status}</span>
                                        </div>
                                    </div>
                                    <CardDescription>{step.description}</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <Dialog>
                                        <DialogTrigger asChild>
                                            <Button>
                                                <Upload className="mr-2 size-4" /> Upload Proof
                                            </Button>
                                        </DialogTrigger>
                                        <ReportingDialog stepTitle={step.title} />
                                    </Dialog>
                                </CardContent>
                            </Card>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
