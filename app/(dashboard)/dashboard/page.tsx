import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { SubscriptionStatus } from '@/components/billing/SubscriptionStatus';
import { isEnvConfigured } from '@/lib/env';

export default async function DashboardPage() {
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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome back</h1>
        <p className="text-muted-foreground">
          Manage bookings, profile, and billing from this dashboard.
        </p>
      </div>
      <SubscriptionStatus />
    </div>
  );
}
