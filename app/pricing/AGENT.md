# Pricing Page

- Present billing plans using reusable UI; rely on `components/billing` to keep this server component minimal.
- When Stripe credentials are absent, render an installation callout and pass `disabled` to pricing cards so no client checkout hooks mount.
