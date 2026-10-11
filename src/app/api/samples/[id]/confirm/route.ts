import { NextResponse } from 'next/server';
import { requireHousehold } from '@/lib/auth';
import { confirmAttribution } from '@/lib/attribute';
import { ObjectId } from 'mongodb';

/**
 * EVURO INC — Identity Verification Bridge
 * Confirms dog identity and triggers EMA biometric learning.
 */
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { dogId, householdId } = await request.json();

    // Enforce household security
    const { uid, db } = await requireHousehold(request, householdId);

    try {
      await confirmAttribution(db, new ObjectId(id), new ObjectId(dogId), uid);
      return NextResponse.json({ ok: true });
    } catch (error) {
      console.error('Attribution confirmation failed:', error);
      return NextResponse.json({ error: 'CONFIRMATION_FAILED' }, { status: 500 });
    }
  } catch (error: any) {
    // Return early if requireHousehold threw a Response
    if (error instanceof Response) return error;

    console.error('Registry verification failure:', error);
    return NextResponse.json({ error: 'UNAUTHORIZED_ACCESS' }, { status: 401 });
  }
}
