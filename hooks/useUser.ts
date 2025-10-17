'use client';

import { useQuery } from '@tanstack/react-query';
import { useSupabase } from './useSupabase';

export function useUser() {
  const supabase = useSupabase();

  return useQuery({
    queryKey: ['profiles', 'current'],
    queryFn: async () => {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) {
        throw userError;
      }

      if (!user) {
        return null;
      }

      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (error) {
        throw error;
      }

      return data;
    },
  });
}
