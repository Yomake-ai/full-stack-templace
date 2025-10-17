# POST /api/billing/webhook

- Verify Stripe webhook signatures with `STRIPE_WEBHOOK_SECRET` and branch logic by `event.type`.
- Extend the switch statement to sync subscription state into Supabase when implementing billing workflows.
