import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { isEnvConfigured } from '@/lib/env';

export default async function SettingsPage() {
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
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Update application preferences and manage your subscription.
        </p>
      </div>

      <div className="rounded-lg border bg-card text-card-foreground p-6 space-y-4">
        <div>
          <h2 className="text-xl font-semibold">Security</h2>
          <p className="text-sm text-muted-foreground">
            Manage authentication and security options.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-semibold">Notifications</h2>
          <p className="text-sm text-muted-foreground">
            Configure email and in-app notifications.
          </p>
        </div>
      </div>
    </div>
  );
}
