'use client';

import { useQuery } from '@tanstack/react-query';
import { useSupabase } from './useSupabase';

export function useAuth() {
  const supabase = useSupabase();

  return useQuery({
    queryKey: ['auth', 'user'],
    queryFn: async () => {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      if (error) {
        throw error;
      }

      return user;
    },
    staleTime: 60_000,
  });
}
