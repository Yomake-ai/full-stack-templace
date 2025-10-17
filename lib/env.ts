const REQUIRED_KEYS = [
  'NEXT_PUBLIC_SUPABASE_URL',
  'NEXT_PUBLIC_SUPABASE_ANON_KEY',
  'SUPABASE_SERVICE_ROLE_KEY',
  'SUPABASE_ACCESS_TOKEN',
  'STRIPE_SECRET_KEY',
  'STRIPE_WEBHOOK_SECRET',
  'NEXT_PUBLIC_STRIPE_PUBLIC_KEY',
  'NEXT_PUBLIC_APP_URL',
] as const;

type RequiredKey = (typeof REQUIRED_KEYS)[number];

export function requiredEnvKeys() {
  return [...REQUIRED_KEYS];
}

export function getEnvValues() {
  return REQUIRED_KEYS.reduce<Record<string, string>>((acc, key) => {
    acc[key] = (process.env[key] ?? '').trim();
    return acc;
  }, {});
}

export function getMissingEnvKeys() {
  return REQUIRED_KEYS.filter((key) => !(process.env[key] ?? '').trim());
}

export function isEnvConfigured() {
  return getMissingEnvKeys().length === 0;
}

export function assertEnvAvailable(key: RequiredKey) {
  const value = process.env[key];
  if (!value || !value.trim()) {
    throw new Error(`Missing "${key}". Run the installation wizard to configure environment variables.`);
  }
  return value.trim();
}
