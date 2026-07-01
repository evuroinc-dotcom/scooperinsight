import { NextResponse } from "next/server";

const ITEM_TOTAL = '29.00';

export async function POST(request: Request) {
  const { optionId } = await request.json();
  
  const shippingAmount = optionId === 'express' ? '15.00' : '0.00';
  const newAmount = (parseFloat(ITEM_TOTAL) + parseFloat(shippingAmount)).toFixed(2);

  return NextResponse.json({
    shippingOptionId: optionId,
    newAmount,
    currencyCode: 'USD',
  });
}
