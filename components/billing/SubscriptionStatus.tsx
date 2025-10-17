'use client';

import { useQuery } from '@tanstack/react-query';
import { useSupabase } from '@/hooks/useSupabase';

export function SubscriptionStatus() {
  const supabase = useSupabase();

  const { data: subscription } = useQuery({
    queryKey: ['subscriptions', 'current'],
    queryFn: async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        return null;
      }

      const { data } = await supabase
        .from('subscriptions')
        .select('*')
        .eq('user_id', user.id)
        .single();

      return data;
    },
  });

  return (
    <div className="rounded-lg border bg-card p-6 shadow-sm">
      <h2 className="text-xl font-semibold">Subscription Status</h2>
      {subscription ? (
        <div className="mt-4 space-y-2 text-sm text-muted-foreground">
          <p>
            Current plan: <span className="font-medium">{subscription.plan_name ?? 'Custom'}</span>
          </p>
          <p>Status: {subscription.status}</p>
        </div>
      ) : (
        <p className="mt-4 text-sm text-muted-foreground">
          No active subscription. Upgrade from the pricing page to unlock premium features.
        </p>
      )}
    </div>
  );
}
