# Install Page

- Render the interactive wizard that gathers Supabase and Stripe credentials and posts them to `/api/install`.
- Keep this page server-only; all interactivity lives in `components/install/InstallWizard`.
- If the environment is already configured, redirect back to the dashboard so the wizard only appears during first-time setup.
