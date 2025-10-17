import { PricingCard } from '@/components/billing/PricingCard';
import { InstallCallout } from '@/components/install/InstallCallout';
import { getMissingEnvKeys, isEnvConfigured } from '@/lib/env';

const pricingPlans = [
  {
    name: 'Starter',
    price: '$19',
    period: 'month',
    description: 'All the basics for individuals and hobby projects.',
    features: [
      'Up to 3 active bookings',
      'Email support',
      'Basic analytics',
    ],
    priceId: 'price_starter',
  },
  {
    name: 'Pro',
    price: '$49',
    period: 'month',
    description: 'Advanced features for small teams and businesses.',
    features: [
      'Unlimited bookings',
      'Priority support',
      'Advanced analytics',
      'Stripe billing',
    ],
    priceId: 'price_pro',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'Tailored solutions and dedicated support for enterprises.',
    features: [
      'Dedicated account manager',
      'Custom integrations',
      'Uptime SLA',
    ],
    priceId: 'price_enterprise',
  },
];

export default function PricingPage() {
  const envReady = isEnvConfigured();
  const missingKeys = getMissingEnvKeys();

  return (
    <section className="container py-16 space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">
          Pricing that grows with you
        </h1>
        <p className="text-muted-foreground">
          Choose the plan that fits your booking volume and business needs.
        </p>
      </div>
      {!envReady && (
        <InstallCallout
          missingKeys={missingKeys}
          heading="Complete setup to enable live billing"
          description="Stripe checkout is disabled until the installation wizard stores your API keys. Plans remain visible so you can choose the right tier ahead of time."
        />
      )}
      <div className="grid gap-6 md:grid-cols-3">
        {pricingPlans.map((plan) => (
          <PricingCard key={plan.name} plan={plan} disabled={!envReady} />
        ))}
      </div>
    </section>
  );
}
