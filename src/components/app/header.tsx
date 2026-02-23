
'use client';

import { LayoutGrid } from 'lucide-react';
import Link from 'next/link';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';

const Logo = () => (
  <svg
    width="120"
    height="40"
    viewBox="0 0 250 80"
    className="text-gray-100"
    fill="currentColor"
  >
    <text
      x="10"
      y="55"
      fontFamily="serif"
      fontSize="35"
      fontWeight="bold"
      letterSpacing="1"
    >
      <tspan>E</tspan>
      <tspan>V</tspan>
      <tspan>U</tspan>
      <tspan>R</tspan>
      <tspan>O</tspan>
    </text>
    <line
      x1="10"
      y1="65"
      x2="140"
      y2="65"
      stroke="currentColor"
      strokeWidth="1"
    />
  </svg>
);

export default function Header() {
  return (
    <header className="bg-gray-900 text-gray-200 border-b border-gray-800 shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
           <Link href="/">
            <Logo />
          </Link>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="text-sm font-semibold text-green-400">
              Hydra (French Bulldog)
            </p>
            <p className="text-xs text-gray-400">3 years old</p>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-gray-800">
                <LayoutGrid className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link href="/">Register Device</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/check-data">Check Data</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/enhanced-report">Enhanced Wellness Report</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/">Login / Sign Up</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
