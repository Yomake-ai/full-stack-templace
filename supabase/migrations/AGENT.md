# Database Migrations

- Store ordered SQL files that create and evolve the schema; keep filenames zero-padded.
- Write migrations to work with Supabase's `supabase db diff` tooling and include RLS policies where relevant.
