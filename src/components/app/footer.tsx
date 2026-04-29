'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="text-center text-muted-foreground text-sm p-4 border-t">
      <div className="flex justify-center items-center space-x-2 md:space-x-4">
        <Link href="/" className="hover:text-primary transition-colors font-bold">© 2025 EVURO</Link>
        <span className="text-gray-400">|</span>
        <Link href="/terms" className="hover:text-primary transition-colors">Copyright & Trademark</Link>
        <span className="text-gray-400">|</span>
        <Link href="/privacy" className="hover:text-primary transition-colors">EVURO Privacy Statement</Link>
      </div>
    </footer>
  );
}