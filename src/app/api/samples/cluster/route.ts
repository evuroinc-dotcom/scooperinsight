import { NextResponse } from 'next/server';
import { getDb } from '@/lib/mongo';
import { requireAccount } from '@/lib/auth';
import { clusterUnassignedSamples } from '@/lib/attribute';

/**
 * EVURO INC — Walker Spectral Clustering
 */
export async function GET(request: Request) {
  try {
    const { accountId } = await requireAccount(request);
    const db = await getDb();
    const clusters = await clusterUnassignedSamples(db, accountId);
    return NextResponse.json({ clusters });
  } catch (error: any) {
    if (error instanceof Response) return error;
    return NextResponse.json({ error: 'INTERNAL_ERROR' }, { status: 500 });
  }
}
