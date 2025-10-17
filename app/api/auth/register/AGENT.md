# POST /api/auth/register

- Accept `email`, `password`, optional `name`; create Supabase user and seed `profiles`.
- Keep returned payload consistent with other auth routes and hide internal errors behind generic messages.
