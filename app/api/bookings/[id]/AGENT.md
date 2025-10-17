# /api/bookings/[id] Handlers

- Require the dynamic `id` param in GET/PUT/DELETE; filter by `user_id` to enforce row-level security in the app layer.
- Keep updates minimal—validate payload fields before calling Supabase.
