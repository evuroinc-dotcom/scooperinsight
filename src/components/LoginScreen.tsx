'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  GoogleAuthProvider,
  OAuthProvider,
  isSignInWithEmailLink,
  sendSignInLinkToEmail,
  signInWithEmailLink,
  signInWithPopup,
} from 'firebase/auth';
import { useFirebase } from '@/firebase/provider';

const SUPPORT_EMAIL = 'support@scooperleash.com';
const EMAIL_KEY = 'si_email_for_signin';

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.8 6.1C12.3 13.6 17.7 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z" />
      <path fill="#FBBC05" d="M10.4 28.7c-.5-1.5-.8-3.1-.8-4.7s.3-3.2.8-4.7l-7.8-6.1C1 16.4 0 20.1 0 24s1 7.6 2.6 10.8l7.8-6.1z" />
      <path fill="#34A853" d="M24 48c6.2 0 11.4-2 15.2-5.5l-7.5-5.8c-2.1 1.4-4.7 2.3-7.7 2.3-6.3 0-11.7-4.1-13.6-9.8l-7.8 6.1C6.5 42.6 14.6 48 24 48z" />
    </svg>
  );
}

function MicrosoftIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 21 21" aria-hidden="true">
      <rect x="1" y="1" width="9" height="9" fill="#F25022" />
      <rect x="11" y="1" width="9" height="9" fill="#7FBA00" />
      <rect x="1" y="11" width="9" height="9" fill="#00A4EF" />
      <rect x="11" y="11" width="9" height="9" fill="#FFB900" />
    </svg>
  );
}

export default function LoginScreen() {
  const router = useRouter();
  const { auth, user, isUserLoading } = useFirebase();
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [finishingLink, setFinishingLink] = useState(false);

  useEffect(() => {
    if (!isUserLoading && user && !user.isAnonymous) router.replace('/');
  }, [user, isUserLoading, router]);

  useEffect(() => {
    if (!auth || typeof window === 'undefined') return;
    if (!isSignInWithEmailLink(auth, window.location.href)) return;
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(EMAIL_KEY);
    } catch {
      stored = null;
    }
    if (!stored) {
      setFinishingLink(true);
      setMessage('Enter the email address you used, then press Continue to finish signing in.');
      return;
    }
    setBusy(true);
    signInWithEmailLink(auth, stored, window.location.href)
      .then(() => {
        try {
          window.localStorage.removeItem(EMAIL_KEY);
        } catch {
          /* ignore */
        }
      })
      .catch(() => setError('That sign-in link is invalid or expired. Request a new one.'))
      .finally(() => setBusy(false));
  }, [auth]);

  async function handleEmail() {
    if (!auth) return;
    const value = email.trim();
    if (!value || !value.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }
    setBusy(true);
    setError(null);
    try {
      if (finishingLink) {
        await signInWithEmailLink(auth, value, window.location.href);
      } else {
        await sendSignInLinkToEmail(auth, value, {
          url: window.location.origin + '/login',
          handleCodeInApp: true,
        });
        try {
          window.localStorage.setItem(EMAIL_KEY, value);
        } catch {
          /* ignore */
        }
        setMessage('Check your inbox. We sent a sign-in link to ' + value + '.');
      }
    } catch {
      setError('Could not complete email sign-in. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  async function handleProvider(kind: 'google' | 'microsoft') {
    if (!auth) return;
    setBusy(true);
    setError(null);
    try {
      const provider = kind === 'google' ? new GoogleAuthProvider() : new OAuthProvider('microsoft.com');
      await signInWithPopup(auth, provider);
    } catch (e: unknown) {
      const code = (e as { code?: string })?.code;
      if (code !== 'auth/popup-closed-by-user' && code !== 'auth/cancelled-popup-request') {
        setError('Sign-in failed. Please try again or use another method.');
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col bg-[#060b0d] text-neutral-900">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 50% at 15% 85%, rgba(255,20,147,0.25), transparent 60%), radial-gradient(50% 45% at 90% 75%, rgba(255,215,0,0.18), transparent 60%), #060b0d',
        }}
      />

      <header className="relative z-10 flex items-center justify-between bg-white/95 px-6 py-3 shadow-sm">
        <span className="text-sm font-bold tracking-tight">ScooperInsight</span>
        <a href={'mailto:' + SUPPORT_EMAIL} className="text-sm text-neutral-700 hover:underline">
          Support
        </a>
      </header>

      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-10">
        <div className="w-full max-w-md rounded-2xl bg-white/90 p-8 shadow-2xl backdrop-blur">
          <h1 className="text-center text-3xl font-extrabold tracking-tight">
            Welcome to Scooper<span className="text-amber-500">Insight</span>
          </h1>
          <p className="mt-2 text-center text-sm text-neutral-600">
            Sign in to access your dashboard as a visitor or partner
          </p>

          <label htmlFor="si-email" className="mt-8 block text-sm font-semibold">
            Email Address
          </label>
          <input
            id="si-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleEmail();
            }}
            placeholder="Enter your email address"
            className="mt-2 w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm outline-none focus:border-amber-500"
          />

          <button
            onClick={handleEmail}
            disabled={busy || !auth}
            className="mt-4 w-full rounded-lg bg-neutral-900 py-3 text-sm font-semibold text-white hover:bg-black disabled:opacity-60"
          >
            {busy ? 'Please wait…' : 'Continue with Email'}
          </button>

          {message && <p className="mt-3 text-center text-sm text-emerald-700">{message}</p>}
          {error && <p className="mt-3 text-center text-sm text-red-600">{error}</p>}

          <div className="my-5 flex items-center gap-3 text-xs text-neutral-500">
            <span className="h-px flex-1 bg-neutral-300" />
            or continue with
            <span className="h-px flex-1 bg-neutral-300" />
          </div>

          <button
            onClick={() => handleProvider('google')}
            disabled={busy || !auth}
            className="flex w-full items-center justify-center gap-3 rounded-lg border border-neutral-200 bg-white py-3 text-sm font-medium hover:bg-neutral-50 disabled:opacity-60"
          >
            <GoogleIcon /> Continue with Google
          </button>
          <button
            onClick={() => handleProvider('microsoft')}
            disabled={busy || !auth}
            className="mt-3 flex w-full items-center justify-center gap-3 rounded-lg border border-neutral-200 bg-white py-3 text-sm font-medium hover:bg-neutral-50 disabled:opacity-60"
          >
            <MicrosoftIcon /> Continue with Microsoft
          </button>

          <p className="mt-6 text-center text-xs text-neutral-600">
            All visitors and partners must sign in to proceed.
          </p>
          <p className="mt-1 text-center text-xs text-neutral-600">
            Need help?{' '}
            <a href={'mailto:' + SUPPORT_EMAIL} className="underline">
              Contact support
            </a>
          </p>
          <p className="mt-3 text-center text-[11px] font-semibold tracking-[0.25em] text-amber-600">TECHNOLOGY</p>
          <p className="text-center text-sm font-bold tracking-[0.3em] text-neutral-500">EVUROIX</p>
        </div>
      </main>
    </div>
  );
}
