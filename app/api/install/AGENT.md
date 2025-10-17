# Installation API

- Accepts POST requests with `{ values: Record<string, string> }`, persists them to `.env.local` and `.env`, and updates `process.env`.
- Keep validation strict: ignore unknown keys and never expose file paths or secrets in responses.
