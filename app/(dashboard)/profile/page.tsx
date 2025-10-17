import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { isEnvConfigured } from '@/lib/env';

export default async function ProfilePage() {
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

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
        <p className="text-muted-foreground">
          Manage your personal information and preferences.
        </p>
      </div>
      <div className="rounded-lg border bg-card text-card-foreground p-6 space-y-4">
        <div>
          <p className="text-sm text-muted-foreground">Name</p>
          <p className="text-lg font-medium">{profile?.name ?? 'Unnamed'}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Email</p>
          <p className="text-lg font-medium">{profile?.email ?? user.email}</p>
        </div>
      </div>
    </div>
  );
}
