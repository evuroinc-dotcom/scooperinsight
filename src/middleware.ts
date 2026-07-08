import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * EVURO INC — ScooperInsight Platform Middleware
 * Provides active crawler mitigation and platform-level security
 * for the scooperleash.com domain and its subdomains.
 */
export function middleware(request: NextRequest) {
  const { pathname, hostname } = request.nextUrl;

  // 1. Force www if accessing from naked domain (Optional, but recommended for SEO consistency)
  if (process.env.NODE_ENV === 'production' && hostname === 'scooperleash.com') {
    return NextResponse.redirect(`https://www.scooperleash.com${pathname}`, 301);
  }

  // 2. Block common WordPress and PHP exploitation paths to neutralize scanner interference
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

  // 3. Add custom platform headers
  const response = NextResponse.next();
  response.headers.set('X-Platform-Host', 'scooperleash.com');
  response.headers.set('X-Security-Orchestrator', 'EVURO_SHIELD_V4');

  return response;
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
