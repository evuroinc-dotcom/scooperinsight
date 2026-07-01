import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { address } = await request.json();
  
  // High-fidelity validation: Evuro currently only authorizes activations in specific regions
  const supported = !address?.countryCode || address.countryCode === 'US';

  if (!supported) {
    return NextResponse.json({
      error: 'UNSUPPORTED_SHIPPING_ADDRESS',
      message: `Activation protocol not available for ${address.countryCode}.`,
    }, { status: 422 });
  }

  return NextResponse.json({ ok: true });
}
