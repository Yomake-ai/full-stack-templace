import { LoginForm } from '@/components/auth/LoginForm';
import { InstallCallout } from '@/components/install/InstallCallout';
import { getMissingEnvKeys, isEnvConfigured } from '@/lib/env';

export default function LoginPage() {
  if (!isEnvConfigured()) {
    return (
      <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-col justify-center px-6 py-16">
        <InstallCallout
          missingKeys={getMissingEnvKeys()}
          heading="Configure environment variables to enable authentication"
          description="The installation wizard is optional but required to sign in. Complete it once and the login screen will be unlocked for all team members."
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <LoginForm />
      </div>
    </div>
  );
}
