import { createBrowserClient } from '@supabase/ssr';
import { Database } from '@/types/database';
import { assertEnvAvailable } from '@/lib/env';

export function createClient() {
  const url = assertEnvAvailable('NEXT_PUBLIC_SUPABASE_URL');
  const anonKey = assertEnvAvailable('NEXT_PUBLIC_SUPABASE_ANON_KEY');
  return createBrowserClient<Database>(
    url,
    anonKey
  );
}
