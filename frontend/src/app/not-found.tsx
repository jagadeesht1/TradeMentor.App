import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-fintech px-6 text-center">
      <p className="text-6xl font-bold text-neon-blue">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold text-white">Page not found</h1>
      <p className="mt-2 max-w-md text-sm text-white/50">
        The screen you requested does not exist or was moved.
      </p>
      <Link href="/dashboard" className="mt-8">
        <Button>Back to Dashboard</Button>
      </Link>
    </div>
  );
}
