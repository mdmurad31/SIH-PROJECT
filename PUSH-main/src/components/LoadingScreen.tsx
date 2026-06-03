// @/components/LoadingScreen.tsx
'use client';

import { Loader } from '@/components/ui/loader';
import { Icons } from '@/components/icons';

const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="flex items-center gap-4">
        <Icons.Logo className="size-12 text-primary" />
        <h1 className="font-headline text-3xl font-bold text-primary">Swachh Sahayak</h1>
      </div>
      <div className="mt-8">
        <Loader />
      </div>
      <p className="mt-4 text-muted-foreground">Initializing application...</p>
    </div>
  );
};

export default LoadingScreen;
