# POST /api/billing/checkout

- Create a Stripe Checkout Session for subscriptions with the provided `priceId`; set success/cancel URLs from env vars.
- Respond with `{ success, url }` and guard against missing customer metadata.
