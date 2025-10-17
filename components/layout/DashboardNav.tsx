'use client';

import Link from 'next/link';

const resources = [
  { href: '/pricing', label: 'Pricing' },
  { href: 'https://supabase.com/docs', label: 'Supabase Docs' },
  { href: 'https://stripe.com/docs', label: 'Stripe Docs' },
];

export function DashboardNav() {
  return (
    <div>
      <p className="text-sm font-semibold text-muted-foreground">
        Resources
      </p>
      <ul className="mt-3 space-y-2 text-sm">
        {resources.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="text-muted-foreground transition hover:text-foreground"
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
