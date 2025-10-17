# Auth Route Group

- Expose unauthenticated screens like login and register; avoid importing dashboard-only components here.
- Pages should stay lightweight and delegate form logic to `components/auth`.
- Redirect logic is handled via middleware—pages must not fetch protected Supabase data directly.
