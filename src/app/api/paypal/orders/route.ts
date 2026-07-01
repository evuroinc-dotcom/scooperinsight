import { NextResponse } from "next/server";
import {
  Client,
  Environment,
  LogLevel,
  OrdersController,
} from '@paypal/paypal-server-sdk';

/**
 * EVURO INC — PayPal Order Orchestration
 * Securely creates a PayPal checkout order using server-side SDK logic.
 */

const { PAYPAL_CLIENT_ID, PAYPAL_CLIENT_SECRET } = process.env;

const client = new Client({
  clientCredentialsAuthCredentials: {
    oAuthClientId: PAYPAL_CLIENT_ID || "AQ9wBzuzodTcNID_aMhG2Ztib0Xfu5WjpiwoW90bScZqAZ2xk0WewO5Hu72ZaHfk0wgfLttVZF6YvHWF",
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

// Authoritative Pricing Registry
const CLINIC_PRICE = '29.00';

export async function POST() {
  try {
    const collect = {
      body: {
        intent: 'CAPTURE',
        purchaseUnits: [
          {
            referenceId: 'scooper_clinic_monthly',
            description: "ScooperInsight™ Clinic Activation — High-Fidelity Session",
            amount: {
              currencyCode: 'USD',
              value: CLINIC_PRICE,
              breakdown: {
                itemTotal: { currencyCode: 'USD', value: CLINIC_PRICE },
              },
            },
          },
        ],
      },
      prefer: 'return=minimal',
    };

    const { body, ...httpResponse } = await ordersController.ordersCreate(collect);
    const jsonResponse = JSON.parse(body as string);

    return NextResponse.json(jsonResponse, { status: httpResponse.statusCode });
  } catch (error: any) {
    console.error('PayPal Order Error:', error);
    return NextResponse.json({ error: 'Order synchronization failed.' }, { status: 500 });
  }
}
