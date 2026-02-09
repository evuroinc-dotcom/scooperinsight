
'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

// This page is deprecated. The main page now handles the auth flow.
export default function DeprecatedLoginPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/');
  }, [router]);

  return null;
}
