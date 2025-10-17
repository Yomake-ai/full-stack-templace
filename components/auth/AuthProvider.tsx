'use client';

import { createContext, useContext, useMemo } from 'react';
import { createClient } from '@/lib/supabase/client';

const SupabaseContext = createContext<ReturnType<typeof createClient> | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const client = useMemo(() => createClient(), []);
  return <SupabaseContext.Provider value={client}>{children}</SupabaseContext.Provider>;
}

export function useAuthClient() {
  const client = useContext(SupabaseContext);
  if (!client) {
    throw new Error('useAuthClient must be used within AuthProvider');
  }
  return client;
}
