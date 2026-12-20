'use client';

import { useEffect, useState } from 'react';
import { useUser } from '@/firebase/provider';

export default function WelcomeMessage() {
  const { user, isUserLoading } = useUser();
  const [text, setText] = useState<string | null>(null);

  useEffect(() => {
    if (isUserLoading || !user || user.isAnonymous) return;
    const key = 'si_welcomed_' + user.uid;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, '1');
    } catch {
      /* storage blocked: still show once per mount */
    }
    const name = user.displayName || (user.email ? user.email.split('@')[0] : 'there');
    const created = user.metadata?.creationTime;
    const last = user.metadata?.lastSignInTime;
    const isNew = !!created && created === last;
    setText(isNew ? 'Welcome, ' + name + '! Your ScooperInsight account is ready.' : 'Welcome back, ' + name + '.');
    const t = setTimeout(() => setText(null), 6000);
    return () => clearTimeout(t);
  }, [user, isUserLoading]);

  if (!text) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed left-1/2 top-4 z-[9999] -translate-x-1/2 rounded-xl border border-amber-500/40 bg-[#060b0d]/95 px-5 py-3 text-sm font-semibold text-white shadow-lg backdrop-blur"
    >
      {text}
      <button onClick={() => setText(null)} className="ml-4 text-white/60 hover:text-white" aria-label="Dismiss">
        ×
      </button>
    </div>
  );
}
