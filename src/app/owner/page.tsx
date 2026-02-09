
'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

// This page is deprecated and will be removed.
// It redirects to the main dashboard.
export default function DeprecatedOwnerPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/report/demo-walk?plan=pro');
  }, [router]);

  return null;
}
