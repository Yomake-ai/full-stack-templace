'use client';

import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useBookings } from '@/hooks/useBookings';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface Booking {
  id: string;
  title: string;
  description: string | null;
  date: string;
  status: string | null;
}

export function BookingsList({ initialBookings }: { initialBookings: Booking[] }) {
  const queryClient = useQueryClient();
  const { bookings } = useBookings();

  useEffect(() => {
    queryClient.setQueryData(['bookings'], initialBookings);
  }, [initialBookings, queryClient]);

  const data = bookings.data ?? initialBookings;

  if (!data.length) {
    return (
      <div className="rounded-lg border bg-card p-6 text-center text-sm text-muted-foreground">
        No bookings yet. Create your first booking via the API or Supabase dashboard.
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {data.map((booking) => (
        <Card key={booking.id}>
          <CardHeader>
            <CardTitle>{booking.title}</CardTitle>
            <CardDescription>
              {new Date(booking.date).toLocaleString()} • {booking.status ?? 'pending'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              {booking.description ?? 'No description provided.'}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
