import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * EVURO INC — ScooperInsight Platform Middleware
 * Provides active crawler mitigation and platform-level security
 * for the scooperleash.com domain and its subdomains.
 */
export function middleware(request: NextRequest) {
  const { pathname, hostname } = request.nextUrl;

  // Domain Enforcement: Redirect non-canonical apex to www if needed (Optional)
  // For now, we just ensure the platform logic is aware of the identity.

  // Block common WordPress and PHP exploitation paths to neutralize scanner interference
  const blockedPaths = [
    '/wp-admin',
    '/wp-login.php',
    '/wp-content',
    '/wp-includes',
    '/xmlrpc.php',
    '/.env',
    '/config.php',
    '/admin.php',
    '/wp-json'
  ];

  if (blockedPaths.some(path => pathname.startsWith(path) || pathname === path)) {
    return new NextResponse(null, { 
      status: 403,
      statusText: 'Forbidden - Platform Mitigation Protocol Active on scooperleash.com'
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - icons (PWA icons)
     */
    '/((?!_next/static|_next/image|favicon.ico|icons).*)',
  ],
};
