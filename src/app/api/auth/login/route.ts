// app/api/auth/login/route.ts
import { NextResponse } from "next/server";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { findUserCredentialsByEmail } from "@/lib/auth-repository";
import { signSessionToken, sessionCookieOptions } from "@/lib/session";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export async function POST(request: Request) {
  const parsed = loginSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid login details." }, { status: 400 });
  }
  const { email, password } = parsed.data;

  const record = await findUserCredentialsByEmail(email);
  // Same generic error whether the email doesn't exist or the password is
  // wrong — never confirm which, or the endpoint becomes an email-enumeration tool.
  const genericError = NextResponse.json({ error: "Incorrect email or password." }, { status: 401 });

  if (!record) return genericError;
  const valid = await bcrypt.compare(password, record.passwordHash);
  if (!valid) return genericError;

  const response = NextResponse.json({ user_id: record.userId }, { status: 200 });
  response.cookies.set(sessionCookieOptions().name, signSessionToken(record.userId), sessionCookieOptions());
  return response;
}