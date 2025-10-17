# POST /api/auth/login

- Validate `email` and `password`, call `supabase.auth.signInWithPassword`, and return `{ success, user, session }`.
- Always short-circuit with 400/401 responses on invalid credentials; never leak raw Supabase errors.
