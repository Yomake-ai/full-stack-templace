# App Directory Guide

- Organize App Router routes here; group protected modules inside `(dashboard)`, auth screens inside `(auth)`, and setup flows inside `(installation)`.
- Favor server components for data that needs Supabase sessions; fall back to client components only when interactivity is required.
- Keep shared layout concerns minimal—root layout sets theme providers and toaster, route groups handle scoped navigation when needed.
