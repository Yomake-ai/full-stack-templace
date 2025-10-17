import { redirect } from 'next/navigation';
import { InstallWizard } from '@/components/install/InstallWizard';
import { getEnvValues, getMissingEnvKeys, requiredEnvKeys } from '@/lib/env';

export default function InstallPage() {
  const missing = getMissingEnvKeys();
  const initialValues = getEnvValues();

  if (missing.length === 0) {
    redirect('/dashboard');
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-col justify-center gap-8 px-6 py-16">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold">Installation Wizard</h1>
        <p className="text-muted-foreground">
          Provide the optional environment variables so the template can connect to Supabase and Stripe. This flow is intended for the first admin who configures the project.
        </p>
      </div>
      <InstallWizard
        requiredKeys={requiredEnvKeys()}
        initialValues={initialValues}
        missingKeys={missing}
      />
    </div>
  );
}
