import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { Database } from '@/types/database';
import { assertEnvAvailable } from '@/lib/env';

export async function createClient() {
  const cookieStore = await cookies();
  const url = assertEnvAvailable('NEXT_PUBLIC_SUPABASE_URL');
  const anonKey = assertEnvAvailable('NEXT_PUBLIC_SUPABASE_ANON_KEY');

  return createServerClient<Database>(
    url,
    anonKey,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
          }
        },
      },
    }
  );
}

export async function createAdminClient() {
  const url = assertEnvAvailable('NEXT_PUBLIC_SUPABASE_URL');
  const serviceRole = assertEnvAvailable('SUPABASE_SERVICE_ROLE_KEY');
  return createServerClient<Database>(
    url,
    serviceRole,
    {
      cookies: {
        getAll() {
          return [];
        },
        setAll() {},
      },
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}
