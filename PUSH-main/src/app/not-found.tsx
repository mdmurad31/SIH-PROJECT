import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { AlertTriangle, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center space-y-8 p-4 text-center">
      <div className="flex items-center space-x-4">
        <AlertTriangle className="size-16 text-destructive" />
        <h1 className="font-headline text-6xl font-bold text-primary">404</h1>
      </div>
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold md:text-3xl">Page Not Found</h2>
        <p className="max-w-md text-muted-foreground">
          Sorry, we couldn&apos;t find the page you&apos;re looking for. It might have been moved, deleted, or maybe it never existed.
        </p>
      </div>
      <Button asChild>
        <Link href="/">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Go Back Home
        </Link>
      </Button>
    </div>
  );
}
