import { NextResponse } from 'next/server';
import { requireHousehold } from '@/lib/auth';
import { confirmAttribution } from '@/lib/attribute';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const { dogId, householdId } = await request.json();

  const auth = await requireHousehold(request, householdId);
  if (auth.status !== 200) return NextResponse.json({ error: auth.error }, { status: auth.status });

  try {
    await confirmAttribution(id, dogId, 'user');
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ error: 'CONFIRMATION_FAILED' }, { status: 500 });
  }
}
