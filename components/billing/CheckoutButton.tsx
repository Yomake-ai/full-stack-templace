'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { apiFetch } from '@/lib/api/client';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';

export function CheckoutButton({ priceId }: { priceId: string }) {
  const router = useRouter();
  const { data: user } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    if (!user) {
      router.push('/login');
      return;
    }

    try {
      setLoading(true);
      const response = await apiFetch<{ success: true; url: string }>(
        '/api/billing/checkout',
        {
          method: 'POST',
          body: JSON.stringify({
            priceId,
            customerEmail: user.email,
          }),
        }
      );
      router.push(response.url);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button className="w-full" onClick={handleClick} disabled={loading}>
      {loading ? 'Redirecting...' : 'Choose plan'}
    </Button>
  );
}
