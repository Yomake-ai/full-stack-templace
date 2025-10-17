# Installation Route Group

- Hosts the setup wizard that collects environment variables when the project is bootstrapped.
- Avoid importing Supabase helpers here—the wizard must work before credentials exist.
- Redirect away when credentials are already stored so the admin-only experience only runs once.
