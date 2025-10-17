# API Routes Guide

- Add Next.js App Router handlers here for server-side actions (auth, bookings, billing).
- Prefer returning structured JSON `{ success, data }` or `{ error }` and keep business logic concise.
- Secure every route with Supabase session checks where appropriate.
