'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import DarkModeToggle from '@/components/ui/DarkModeToggle';
import { clearAuth, getStoredUser } from '@/lib/auth';
import type { User } from '@/types';

type Props = {
  children: React.ReactNode;
};

export default function AppShell({ children }: Props) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    setUser(getStoredUser());
  }, []);

  const handleLogout = () => {
    clearAuth();
    router.replace('/login');
  };

  const navLinks = [{ href: '/dashboard', label: 'My Tasks' }];

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-5 md:px-8">
      <header className="glass-panel mb-5 flex flex-col gap-3 rounded-2xl p-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold tracking-tight">PulseTodo</h1>
          <p className="text-sm text-muted">Plan smarter. Finish faster.</p>
        </div>

        <div className="flex items-center gap-3">
          <DarkModeToggle />
          <div className="rounded-xl bg-brand/10 px-3 py-2 text-sm text-text">
            {user?.name || 'User'}
          </div>
          <button
            onClick={handleLogout}
            className="rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-glow"
            type="button"
          >
            Logout
          </button>
        </div>
      </header>

      <div className="grid flex-1 gap-5 md:grid-cols-[240px_1fr]">
        <aside className="fancy-card h-fit p-4">
          <p className="mb-3 text-xs uppercase tracking-widest text-muted">Navigation</p>
          <nav className="space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block rounded-xl px-3 py-2 text-sm font-semibold transition ${
                  pathname === link.href ? 'bg-brand text-white' : 'text-text hover:bg-brand/10'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </aside>

        <main className="animate-floatIn">{children}</main>
      </div>
    </div>
  );
}
