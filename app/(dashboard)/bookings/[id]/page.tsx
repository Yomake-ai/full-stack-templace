import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { isEnvConfigured } from '@/lib/env';

interface BookingDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function BookingDetailPage({
  params,
}: BookingDetailPageProps) {
  if (!isEnvConfigured()) {
    return null;
  }

  const { id } = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    notFound();
  }

  const { data: booking } = await supabase
    .from('bookings')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)
    .single();

  if (!booking) {
    notFound();
  }

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">{booking.title}</h1>
      <p className="text-muted-foreground">{booking.description}</p>
      <div className="text-sm text-muted-foreground">
        Scheduled for {new Date(booking.date).toLocaleString()}
      </div>
    </div>
  );
}
