import { headers } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { assertEnvAvailable, isEnvConfigured } from '@/lib/env';

export async function POST(request: NextRequest) {
  if (!isEnvConfigured()) {
    return NextResponse.json(
      { error: 'Stripe credentials missing. Complete the installation wizard first.' },
      { status: 503 }
    );
  }

  const stripe = new Stripe(assertEnvAvailable('STRIPE_SECRET_KEY'), {
    apiVersion: '2024-06-20',
  });

  const signature = headers().get('stripe-signature');

  if (!signature) {
    return NextResponse.json({ error: 'Missing signature' }, { status: 400 });
  }

  const payload = await request.text();

  try {
    const event = stripe.webhooks.constructEvent(
      payload,
      signature,
      assertEnvAvailable('STRIPE_WEBHOOK_SECRET')
    );

    switch (event.type) {
      case 'customer.subscription.created':
      case 'customer.subscription.updated':
      case 'customer.subscription.deleted':
        // TODO: sync subscription with database
        break;
      default:
        break;
    }

    return NextResponse.json({ received: true });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Invalid signature' },
      { status: 400 }
    );
  }
}
