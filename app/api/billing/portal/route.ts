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

    const { customerId } = await request.json();

    if (!customerId) {
      return NextResponse.json({ error: 'Customer ID is required' }, { status: 400 });
    }

    const appUrl = assertEnvAvailable('NEXT_PUBLIC_APP_URL');

    const session = await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: `${appUrl}/dashboard`,
    });

    return NextResponse.json({ success: true, url: session.url });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to create portal session' },
      { status: 500 }
    );
  }
}
