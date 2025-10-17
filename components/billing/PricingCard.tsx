import Link from 'next/link';
import { CheckoutButton } from './CheckoutButton';
import { cn } from '@/lib/utils';

interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  priceId: string;
  highlighted?: boolean;
}

export function PricingCard({ plan, disabled = false }: { plan: PricingPlan; disabled?: boolean }) {
  return (
    <div
      className={cn(
        'flex h-full flex-col justify-between rounded-lg border bg-card p-6 shadow-sm',
        plan.highlighted && 'border-primary shadow-lg'
      )}
    >
      <div className="space-y-4">
        <div>
          <p className="text-sm font-semibold uppercase text-primary">
            {plan.highlighted ? 'Most Popular' : ''}
          </p>
          <h3 className="text-2xl font-bold">{plan.name}</h3>
          <p className="text-sm text-muted-foreground">{plan.description}</p>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-bold">{plan.price}</span>
          {plan.period && (
            <span className="text-sm text-muted-foreground">/ {plan.period}</span>
          )}
        </div>
        <ul className="space-y-2 text-sm">
          {plan.features.map((feature) => (
            <li key={feature} className="text-muted-foreground">
              • {feature}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-6">
        {disabled ? (
          <Link
            href="/install"
            className="inline-flex w-full items-center justify-center rounded-md border px-6 py-3 text-sm font-semibold transition hover:bg-muted"
          >
            Complete setup first
          </Link>
        ) : (
          <CheckoutButton priceId={plan.priceId} />
        )}
      </div>
    </div>
  );
}
