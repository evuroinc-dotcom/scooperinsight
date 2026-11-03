// lib/session.ts
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

const SESSION_COOKIE = "si_session";
const SESSION_SECRET = process.env.SESSION_SECRET as string;

if (!SESSION_SECRET) {
  // Fail loudly at boot rather than silently signing with `undefined`.
  throw new Error("SESSION_SECRET is not set.");
}

interface SessionClaims {
  sub: string; // user_id
  iat: number;
  exp: number;
}

export function signSessionToken(userId: string): string {
  return jwt.sign({ sub: userId }, SESSION_SECRET, { expiresIn: "30d", algorithm: "HS256" });
}

/** Cookie is HttpOnly + Secure + SameSite=Lax — not readable from client JS, not sent cross-site. */
export function sessionCookieOptions() {
  return {
    name: SESSION_COOKIE,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  };
}

export const SESSION_COOKIE_NAME = SESSION_COOKIE;

/**
 * Reads the session cookie in a server component / route handler context.
 * Returns null rather than throwing on a missing/invalid cookie — callers
 * decide whether that means "redirect to login" or "404" for their route.
 */
export async function getAuthenticatedUserId(): Promise<string | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try {
    const claims = jwt.verify(token, SESSION_SECRET, { algorithms: ["HS256"] }) as SessionClaims;
    return claims.sub;
  } catch {
    return null;
  }
}