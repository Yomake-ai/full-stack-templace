# Register Page Instructions

- Compose the registration screen around `<RegisterForm />`; avoid duplicating validation logic.
- Update messaging or layout only; any Supabase mutation logic belongs in the form component.
- Show the installation callout instead of the form when environment credentials are still missing.
