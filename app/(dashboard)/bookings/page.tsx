import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { BookingsList } from '@/components/bookings/BookingsList';
import { isEnvConfigured } from '@/lib/env';

export default async function BookingsPage() {
  if (!isEnvConfigured()) {
    return null;
  }

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const { data: bookings } = await supabase
    .from('bookings')
    .select('*')
    .eq('user_id', user.id)
    .order('date', { ascending: true });

  return (
    <div className="container py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">My Bookings</h1>
      </div>

      <BookingsList initialBookings={bookings || []} />
    </div>
  );
}
