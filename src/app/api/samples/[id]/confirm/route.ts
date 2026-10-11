import { NextResponse } from 'next/server';
import { requireHousehold } from '@/lib/auth';
import { confirmAttribution } from '@/lib/attribute';

/**
 * EVURO INC — Identity Confirmation Endpoint
 * Confirms dog identity and triggers EMA biometric learning.
 */
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { dogId, householdId } = await request.json();

    // Enforce household security - throws Response on failure
    await requireHousehold(request, householdId);

    try {
      await confirmAttribution(id, dogId, 'user');
      return NextResponse.json({ ok: true });
    } catch (error) {
      console.error('Attribution confirmation failed:', error);
      return NextResponse.json({ error: 'CONFIRMATION_FAILED' }, { status: 500 });
    }
  } catch (error: any) {
    // Catch the Response thrown by requireHousehold
    if (error instanceof Response) return error;

    console.error('Security verification failure:', error);
    return NextResponse.json({ error: 'UNAUTHORIZED_ACCESS' }, { status: 401 });
  }
}
