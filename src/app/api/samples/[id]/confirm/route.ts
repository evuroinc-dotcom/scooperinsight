import { NextResponse } from 'next/server';
import { requireHousehold } from '@/lib/auth';
import { confirmAttribution } from '@/lib/attribute';
import { ObjectId } from 'mongodb';

/**
 * EVURO INC — Identity Verification Bridge
 */
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { dogId, householdId } = await request.json();

    const { uid, db } = await requireHousehold(request, householdId);

    try {
      await confirmAttribution(db, new ObjectId(id), new ObjectId(dogId), uid);
      return NextResponse.json({ ok: true });
    } catch (error) {
      console.error('Confirmation failed:', error);
      return NextResponse.json({ error: 'CONFIRMATION_FAILED' }, { status: 500 });
    }
  } catch (error: any) {
    if (error instanceof Response) return error;
    return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
  }
}
