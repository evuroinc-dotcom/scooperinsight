import { NextResponse } from "next/server";
import {
  Client,
  Environment,
  LogLevel,
  OrdersController,
} from '@paypal/paypal-server-sdk';

/**
 * EVURO INC — PayPal Capture Settlement
 * Finalizes the payment after buyer approval using authoritative SDK logic.
 */

const { NEXT_PUBLIC_PAYPAL_CLIENT_ID, PAYPAL_CLIENT_SECRET } = process.env;

const client = new Client({
  clientCredentialsAuthCredentials: {
    oAuthClientId: NEXT_PUBLIC_PAYPAL_CLIENT_ID || "AQ9wBzuzodTcNID_aMhG2Ztib0Xfu5WjpiwoW90bScZqAZ2xk0WewO5Hu72ZaHfk0wgfLttVZF6YvHWF",
    oAuthClientSecret: PAYPAL_CLIENT_SECRET || "",
  },
  timeout: 0,
  environment: Environment.Sandbox,
  logging: {
    logLevel: LogLevel.Info,
    logRequest: { logBody: true },
    logResponse: { logHeaders: true },
  },
});

const ordersController = new OrdersController(client);

export async function POST(
  request: Request,
  { params }: { params: Promise<{ orderId: string }> }
) {
  const { orderId } = await params;
  
  try {
    const collect = {
      id: orderId,
      prefer: 'return=minimal',
    };

    const { body, ...httpResponse } = await ordersController.ordersCapture(collect);
    const jsonResponse = JSON.parse(body as string);

    return NextResponse.json(jsonResponse, { status: httpResponse.statusCode });
  } catch (error: any) {
    console.error('PayPal Capture Error:', error);
    return NextResponse.json({ error: 'Settlement confirmation failed.' }, { status: 500 });
  }
}
