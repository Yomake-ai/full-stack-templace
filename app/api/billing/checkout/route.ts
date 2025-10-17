import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { assertEnvAvailable, isEnvConfigured } from '@/lib/env';

export async function POST(request: NextRequest) {
  try {
    if (!isEnvConfigured()) {
      return NextResponse.json(
        { error: 'Stripe credentials missing. Complete the installation wizard first.' },
        { status: 503 }
      );
    }

    const stripe = new Stripe(assertEnvAvailable('STRIPE_SECRET_KEY'), {
      apiVersion: '2024-06-20',
    });

    const { priceId, customerEmail } = await request.json();

    if (!priceId) {
      return NextResponse.json({ error: 'Price ID is required' }, { status: 400 });
    }

    const appUrl = assertEnvAvailable('NEXT_PUBLIC_APP_URL');

    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${appUrl}/dashboard?checkout=success`,
      cancel_url: `${appUrl}/pricing?checkout=cancelled`,
      customer_email: customerEmail,
    });

    return NextResponse.json({ success: true, url: session.url });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}
