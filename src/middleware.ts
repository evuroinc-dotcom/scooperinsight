import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Technical Middleware for Crawler Mitigation
 * Prevents WordPress-specific probing and unsolicited scanning interference.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Block common WordPress and PHP exploitation paths
  const blockedPaths = [
    '/wp-admin',
    '/wp-login.php',
    '/wp-content',
    '/wp-includes',
    '/xmlrpc.php',
    '/.env',
    '/config.php',
    '/admin.php'
  ];

  if (blockedPaths.some(path => pathname.startsWith(path) || pathname === path)) {
    return new NextResponse(null, { 
      status: 403,
      statusText: 'Forbidden - Platform Mitigation Protocol Active'
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
