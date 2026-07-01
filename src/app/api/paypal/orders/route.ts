
import { NextResponse } from "next/server";

/**
 * EVURO INC — PayPal Order Gateway
 * Securely creates a PayPal checkout order using server-side credentials.
 */

const { NEXT_PUBLIC_PAYPAL_CLIENT_ID, PAYPAL_CLIENT_SECRET } = process.env;
const base = "https://api-m.sandbox.paypal.com";

async function generateAccessToken() {
  const clientId = NEXT_PUBLIC_PAYPAL_CLIENT_ID || "AQ9wBzuzodTcNID_aMhG2Ztib0Xfu5WjpiwoW90bScZqAZ2xk0WewO5Hu72ZaHfk0wgfLttVZF6YvHWF";
  const secret = PAYPAL_CLIENT_SECRET || ""; 
  
  const auth = Buffer.from(clientId + ":" + secret).toString("base64");
  const response = await fetch(`${base}/v1/oauth2/token`, {
    method: "POST",
    body: "grant_type=client_credentials",
    headers: {
      Authorization: `Basic ${auth}`,
    },
  });
  const data = await response.json();
  return data.access_token;
}

export async function POST(request: Request) {
  try {
    const accessToken = await generateAccessToken();
    const url = `${base}/v2/checkout/orders`;
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        intent: "CAPTURE",
        purchase_units: [
          {
            reference_id: "scooper_clinic_monthly",
            amount: {
              currency_code: "USD",
              value: "29.00",
            },
            description: "ScooperInsight™ Clinic Subscription — Monthly Tier"
          },
        ],
      }),
    });
    
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error: any) {
    console.error("PayPal Create Order Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
