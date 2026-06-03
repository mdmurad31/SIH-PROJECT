
// @/components/Certificate.tsx
'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, Share2, ShieldCheck, Trophy } from 'lucide-react';
import StarBorder from './StarBorder';
import { format } from 'date-fns';

type CertificateProps = {
  name: string;
  date: Date;
};

export function Certificate({ name, date }: CertificateProps) {
  return (
    <div className="w-full max-w-4xl p-4">
        <StarBorder color="hsl(var(--accent))" speed="12s" className="w-full">
            <Card className="w-full bg-gradient-to-br from-background to-secondary/50 p-8 text-center shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-grid-slate-100/20 [mask-image:linear-gradient(to_bottom,white_20%,transparent_75%)]"></div>
                <CardContent className="relative z-10">
                    <div className="mb-4">
                        <Trophy className="mx-auto size-16 text-accent" />
                    </div>
                    <p className="text-muted-foreground text-lg mb-2">
                        This certificate is proudly awarded to
                    </p>
                    <h1 className="font-headline text-5xl font-bold text-primary mb-4">
                        {name}
                    </h1>
                    <p className="text-muted-foreground max-w-md mx-auto mb-6">
                        For successfully completing the Swachh Sahayak Citizen Training Program and demonstrating an outstanding commitment to creating a cleaner, greener community.
                    </p>
                    <div className="flex items-center justify-center gap-2 text-2xl font-semibold text-green-600 mb-8">
                        <ShieldCheck />
                        <span>Certified Green Champion</span>
                    </div>

                    <div className="flex justify-between items-center border-t pt-6 text-sm text-muted-foreground">
                        <div>
                            <p className="font-semibold">Date of Completion</p>
                            <p>{format(date, 'MMMM do, yyyy')}</p>
                        </div>
                        <div>
                            <p className="font-semibold">Swachh Sahayak Program</p>
                            <p>Official Training Module</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </StarBorder>
        <div className="mt-8 flex justify-center gap-4">
            <Button variant="outline" size="lg">
                <Download className="mr-2" />
                Download
            </Button>
             <Button size="lg">
                <Share2 className="mr-2" />
                Share
            </Button>
        </div>
    </div>
  );
}
