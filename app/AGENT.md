# App Directory Guide

- Organize App Router routes here; group protected modules inside `(dashboard)` and auth screens inside `(auth)`.
- Favor server components for data that needs Supabase sessions; fall back to client components only when interactivity is required.
- Keep shared layout concerns minimal—root layout sets theme providers and toaster, route groups handle scoped navigation when needed.
