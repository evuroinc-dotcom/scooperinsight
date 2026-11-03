// app/api/auth/signup/route.ts
import { NextResponse } from "next/server";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { createUserWithHousehold, emailExists } from "@/lib/auth-repository";
import { signSessionToken, sessionCookieOptions } from "@/lib/session";

const signupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(10, "Use at least 10 characters."),
  timezone: z.string().default("UTC"),
});

export async function POST(request: Request) {
  const parsed = signupSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid signup details.", issues: parsed.error.issues }, { status: 400 });
  }
  const { email, password, timezone } = parsed.data;

  if (await emailExists(email)) {
    // Deliberately vague — doesn't confirm/deny which part of login would fail,
    // consistent with the login route's error message below.
    return NextResponse.json({ error: "Could not create account with those details." }, { status: 409 });
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const { userId, householdId } = await createUserWithHousehold(email, passwordHash, timezone);

  const response = NextResponse.json({ user_id: userId, household_id: householdId }, { status: 201 });
  response.cookies.set(sessionCookieOptions().name, signSessionToken(userId), sessionCookieOptions());
  return response;
}