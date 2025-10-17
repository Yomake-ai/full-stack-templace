'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from '@/components/ui/toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface InstallWizardProps {
  requiredKeys: string[];
  initialValues: Record<string, string>;
  missingKeys: string[];
}

export function InstallWizard({
  requiredKeys,
  initialValues,
  missingKeys,
}: InstallWizardProps) {
  const router = useRouter();
  const [values, setValues] = useState(() => ({ ...initialValues }));
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (key: string, value: string) => {
    setValues((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      const response = await fetch('/api/install', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ values }),
      });

      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new Error(body.error ?? 'Failed to save environment variables.');
      }

      toast.success('Environment variables saved. You can now use the app.');
      router.push('/');
      router.refresh();
    } catch (error: any) {
      toast.error(error.message ?? 'Failed to save environment variables.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="rounded-lg border bg-card p-6 shadow-sm">
        <p className="text-sm text-muted-foreground">
          Missing keys: {missingKeys.length ? missingKeys.join(', ') : 'None'}
        </p>
      </div>
      <div className="space-y-4">
        {requiredKeys.map((key) => (
          <div key={key} className="space-y-2">
            <Label htmlFor={key}>{key}</Label>
            <Input
              id={key}
              name={key}
              value={values[key] ?? ''}
              onChange={(event) => handleChange(key, event.target.value)}
              required
            />
          </div>
        ))}
      </div>
      <Button type="submit" className="w-full" disabled={submitting}>
        {submitting ? 'Saving...' : 'Save & Continue'}
      </Button>
    </form>
  );
}
