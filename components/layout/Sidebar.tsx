'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { DashboardNav } from './DashboardNav';

const navItems = [
  { href: '/dashboard', label: 'Overview' },
  { href: '/bookings', label: 'Bookings' },
  { href: '/profile', label: 'Profile' },
  { href: '/settings', label: 'Settings' },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 border-r bg-background/60 backdrop-blur md:block">
      <div className="space-y-6 p-6">
        <div>
          <p className="text-sm font-semibold text-muted-foreground">
            Navigation
          </p>
          <nav className="mt-3 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'block rounded-md px-3 py-2 text-sm font-medium transition hover:bg-muted',
                  pathname === item.href && 'bg-muted text-foreground'
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <DashboardNav />
      </div>
    </aside>
  );
}
