import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { QueryProvider } from '@/components/providers/QueryProvider';
import { InstallCallout } from '@/components/install/InstallCallout';
import { getMissingEnvKeys, isEnvConfigured } from '@/lib/env';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!isEnvConfigured()) {
    return (
      <div className="mx-auto flex min-h-screen w-full max-w-3xl flex-col justify-center px-6 py-16">
        <InstallCallout
          missingKeys={getMissingEnvKeys()}
          heading="Finish installation to unlock the dashboard"
          description="Add your Supabase and Stripe credentials via the one-time installation wizard. After the first admin completes setup, every teammate can use the dashboard normally."
        />
      </div>
    );
  }

  return (
    <QueryProvider>
      <div className="min-h-screen bg-muted/20">
        <Header />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 p-6">{children}</main>
        </div>
      </div>
    </QueryProvider>
  );
}
