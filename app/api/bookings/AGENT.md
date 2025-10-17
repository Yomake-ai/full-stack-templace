# Bookings API

- Keep CRUD handlers in this folder; ensure every request confirms ownership via Supabase before touching data.
- Response payloads must always be `{ success, data }` with helpful 400/401/404 errors when appropriate.
