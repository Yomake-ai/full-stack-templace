# Yomake Next.js Full-Stack Template

- Keep this repository framework-agnostic enough for bookings-style SaaS apps needing auth, database, and Stripe billing.
- When extending the template, prefer server components for protected data and keep API routes lean.
- Ensure `.env.example` lists every variable the sandbox must prefill; never commit real credentials.
- Keep the installation wizard (`/install`) functional—any new required env keys must be surfaced there and saved to `.env.local`.
- Before adding dependencies, confirm they align with Next 15 App Router and Supabase SSR requirements.
- Update the directory-specific `AGENT.md` files whenever you introduce new capabilities so agents know where to modify code.
