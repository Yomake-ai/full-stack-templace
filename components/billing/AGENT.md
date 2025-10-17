# Billing Components

- Encapsulate pricing UI, checkout triggers, and subscription status widgets.
- Interact with Stripe through `/api/billing` routes instead of calling the SDK directly from the client.
- Keep CTAs resilient—when Stripe keys are missing, fall back to install callouts instead of rendering live checkout buttons.
