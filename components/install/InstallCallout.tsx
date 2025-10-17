import Link from 'next/link';

interface InstallCalloutProps {
  missingKeys: string[];
  heading?: string;
  description?: string;
}

export function InstallCallout({
  missingKeys,
  heading = 'Complete the installation wizard',
  description = 'Environment variables are optional for first boot, but required for Supabase auth and Stripe billing. Run the wizard to finish setup.',
}: InstallCalloutProps) {
  return (
    <div className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-primary/10 via-background to-secondary/20 p-10 shadow-sm">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-3">
          <span className="inline-flex items-center rounded-full border border-primary/40 px-3 py-1 text-xs font-medium uppercase tracking-wide text-primary">
            Installation pending
          </span>
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
            {heading}
          </h2>
          <p className="max-w-xl text-sm text-muted-foreground md:text-base">
            {description}
          </p>
          {missingKeys.length > 0 && (
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Missing keys:{' '}
              <span className="text-foreground">{missingKeys.join(', ')}</span>
            </p>
          )}
        </div>
        <Link
          href="/install"
          className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
        >
          Open installation wizard
        </Link>
      </div>
    </div>
  );
}
