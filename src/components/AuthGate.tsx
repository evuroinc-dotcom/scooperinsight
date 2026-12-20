'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase/provider';

export default function AuthGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const signedIn = !!user && !user.isAnonymous;

  useEffect(() => {
    if (!isUserLoading && !signedIn) router.replace('/login');
  }, [isUserLoading, signedIn, router]);

  if (isUserLoading || !signedIn) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-sm text-white/60">
        Checking sign-in…
      </div>
    );
  }

  return <>{children}</>;
}
