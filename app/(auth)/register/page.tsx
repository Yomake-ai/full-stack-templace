import { RegisterForm } from '@/components/auth/RegisterForm';
import { InstallCallout } from '@/components/install/InstallCallout';
import { getMissingEnvKeys, isEnvConfigured } from '@/lib/env';

export default function RegisterPage() {
  if (!isEnvConfigured()) {
    return (
      <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-col justify-center px-6 py-16">
        <InstallCallout
          missingKeys={getMissingEnvKeys()}
          heading="Run the installation wizard before creating accounts"
          description="Environment variables are optional at boot, but you need to complete the one-time wizard to unlock Supabase sign up and session management."
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <RegisterForm />
      </div>
    </div>
  );
}
