'use client';

import { useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { useFirebase } from '@/firebase/provider';

export default function SwitchAccountButton({ className }: { className?: string }) {
  const router = useRouter();
  const { auth, user } = useFirebase();

  if (!user || user.isAnonymous) return null;

  async function handleSwitch() {
    try {
      ['si_accountId', 'si_pet', 'si_device'].forEach((k) => window.localStorage.removeItem(k));
    } catch {
      /* ignore */
    }
    if (auth) await signOut(auth);
    router.replace('/login');
  }

  return (
    <button onClick={handleSwitch} className={className ?? 'text-sm underline'}>
      Switch account
    </button>
  );
}
