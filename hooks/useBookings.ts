'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api/client';

interface BookingPayload {
  title: string;
  date: string;
  description?: string;
}

export function useBookings() {
  const queryClient = useQueryClient();

  const bookings = useQuery({
    queryKey: ['bookings'],
    queryFn: async () => {
      const response = await apiFetch<{ success: true; data: any[] }>('/api/bookings');
      return response.data;
    },
  });

  const createBooking = useMutation({
    mutationFn: async (payload: BookingPayload) => {
      const response = await apiFetch<{ success: true; data: any }>(
        '/api/bookings',
        {
          method: 'POST',
          body: JSON.stringify(payload),
        }
      );

      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
    },
  });

  return {
    bookings,
    createBooking,
  };
}
