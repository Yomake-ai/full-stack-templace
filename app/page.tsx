import { InstallCallout } from '@/components/install/InstallCallout';
import { getMissingEnvKeys, isEnvConfigured } from '@/lib/env';

export default function Home() {
  const envReady = isEnvConfigured();
  const missingKeys = getMissingEnvKeys();

  return (
    <div className="relative flex min-h-screen flex-col">
      <header className="border-b">
        <div className="container flex flex-col gap-6 py-16 text-center md:py-24">
          <span className="mx-auto rounded-full border px-3 py-1 text-sm text-muted-foreground">
            Supabase + Stripe + Next.js 15
          </span>
          <h1 className="text-balance text-4xl font-bold tracking-tight md:text-6xl">
            Launch full-stack booking experiences in days, not weeks.
          </h1>
          <p className="text-pretty text-lg text-muted-foreground md:text-xl">
            A production-ready template for authentication, bookings, and billing built for modern product teams.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="/register"
              className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
              Get Started
            </a>
            <a
              href="/pricing"
              className="inline-flex items-center justify-center rounded-md border px-6 py-3 text-base font-semibold transition hover:bg-muted"
            >
              View Pricing
            </a>
          </div>
        </div>
      </header>
      <main className="container flex flex-1 flex-col gap-16 py-16">
        {!envReady && (
          <InstallCallout
            missingKeys={missingKeys}
            heading="Optional installation wizard for first-time setup"
            description="The template runs even without credentials. When you are ready to enable authentication and billing, open the wizard to enter Supabase and Stripe keys."
          />
        )}
        <section className="grid gap-8 md:grid-cols-3">
          <div className="rounded-lg border bg-card p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Authentication</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Supabase-powered auth flows with middleware protection and guards.
            </p>
          </div>
          <div className="rounded-lg border bg-card p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Bookings</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Server components and API routes for managing bookings data.
            </p>
          </div>
          <div className="rounded-lg border bg-card p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Billing</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Stripe checkout, portal, and webhook integration ready to go.
            </p>
          </div>
        </section>
      </main>
      <footer className="border-t">
        <div className="container flex flex-col items-center justify-between gap-3 py-6 text-sm text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} Yomake Template.</p>
          <div className="flex items-center gap-4">
            <a href="/pricing" className="hover:text-foreground">
              Pricing
            </a>
            <a href="/login" className="hover:text-foreground">
              Login
            </a>
            <a href="/register" className="hover:text-foreground">
              Register
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
