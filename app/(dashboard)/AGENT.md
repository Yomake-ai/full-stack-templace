# Dashboard Route Group

- Wrap protected routes that require a signed-in Supabase user; redirect logic already lives in middleware.
- Use this layout to compose shared navigation (header, sidebar) and keep page components focused on data rendering.
- When environment variables are missing, render the install callout instead of dashboard chrome so client hooks do not mount prematurely.
