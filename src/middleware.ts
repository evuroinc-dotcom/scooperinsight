import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/request';

/**
 * ScooperInsight ® — Security & Domain Orchestrator
 * Active crawler mitigation and platform-level security for scooperleash.com.
 */
export function middleware(request: NextRequest) {
  const { pathname, hostname } = request.nextUrl;

  // 1. Production Domain Canonicalization
  if (process.env.NODE_ENV === 'production' && hostname === 'scooperleash.com') {
    return NextResponse.redirect(`https://www.scooperleash.com${pathname}`, 301);
  }

  // 2. Automated Exploit Mitigation (Neutralize scanner interference)
  const blockedPaths = [
    '/wp-admin', '/wp-login.php', '/wp-content', '/wp-includes',
    '/xmlrpc.php', '/.env', '/config.php', '/admin.php', '/wp-json'
  ];

  if (blockedPaths.some(path => pathname.startsWith(path) || pathname === path)) {
    return new NextResponse(null, { 
      status: 403,
      statusText: 'Access Denied - Security Protocol Active on scooperleash.com'
    });
  }

  // 3. Platform Identity Headers
  const response = NextResponse.next();
  response.headers.set('X-Platform-Host', 'scooperleash.com');
  response.headers.set('X-Security-Orchestrator', 'SCOOPER_SHIELD_V4');

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|icons).*)',
  ],
};