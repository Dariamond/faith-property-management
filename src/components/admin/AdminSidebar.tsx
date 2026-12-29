'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { adminLogoutAction } from '@/app/admin/login/actions';
import Icon from '@/components/Icon';

const NAV = [
  { label: 'Dashboard', href: '/admin', icon: 'grid' },
  { label: 'Properties', href: '/admin/properties', icon: 'home' },
  { label: 'Applications', href: '/admin/applications', icon: 'doc' },
  { label: 'Maintenance', href: '/admin/maintenance', icon: 'wrench' },
  { label: 'Payments', href: '/admin/payments', icon: 'card' },
  { label: 'Inquiries', href: '/admin/inquiries', icon: 'mail' },
  { label: 'Users', href: '/admin/users', icon: 'user' },
  { label: 'Settings', href: '/admin/settings', icon: 'settings' },
];

function NavLinks({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <nav className="flex flex-1 flex-col gap-1">
      {NAV.map((item) => {
        const active =
          item.href === '/admin'
            ? pathname === '/admin'
            : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={`flex items-center gap-3 rounded-[10px] px-3 py-[10px] text-[13px] transition ${
              active
                ? 'bg-gold text-[#17202a] font-extrabold'
                : 'text-[#dbe4ea] hover:bg-white/10'
            }`}
          >
            <Icon name={item.icon} className="h-4 w-4" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function SidebarFooter({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="mt-4 border-t border-white/10 pt-4">
      <Link
        href="/"
        onClick={onNavigate}
        className="block py-2 text-[12px] text-[#aebbc5] hover:text-gold"
      >
        ← View website
      </Link>
      <button
        onClick={() => adminLogoutAction()}
        className="w-full rounded-[10px] bg-white/10 py-2 text-[13px] font-bold hover:bg-white/20"
      >
        Log out
      </button>
    </div>
  );
}

function Logo() {
  return (
    <Link href="/admin" className="flex items-center gap-2 font-black">
      <span className="grid h-9 w-9 place-items-center rounded-[10px] border-2 border-gold text-gold">
        <Icon name="home" className="h-5 w-5" />
      </span>
      <span className="leading-tight">
        Faith PMI
        <small className="block text-[9px] tracking-[2px] text-[#aebbc5]">
          ADMIN
        </small>
      </span>
    </Link>
  );
}

/* ── Desktop sidebar ─────────────────────────────────────────────────────── */
export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-screen w-[240px] flex-none flex-col bg-navy p-5 text-white md:flex">
      <div className="mb-8">
        <Logo />
      </div>
      <NavLinks pathname={pathname} />
      <SidebarFooter />
    </aside>
  );
}

/* ── Mobile top bar + drawer ─────────────────────────────────────────────── */
export function AdminMobileHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const currentLabel =
    NAV.find((item) =>
      item.href === '/admin'
        ? pathname === '/admin'
        : pathname.startsWith(item.href)
    )?.label ?? 'Admin';

  return (
    <>
      {/* Top bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between bg-navy px-4 py-3 text-white md:hidden">
        <Logo />
        <div className="flex items-center gap-3">
          <span className="text-[12px] text-[#aebbc5]">{currentLabel}</span>
          <button
            onClick={() => setOpen(true)}
            aria-label="Open navigation menu"
            className="grid h-9 w-9 place-items-center rounded-[8px] hover:bg-white/10"
          >
            {/* Hamburger icon */}
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </header>

      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col bg-navy p-5 text-white transition-transform duration-300 md:hidden ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-8 flex items-center justify-between">
          <Logo />
          <button
            onClick={() => setOpen(false)}
            aria-label="Close navigation menu"
            className="grid h-8 w-8 place-items-center rounded-[8px] hover:bg-white/10"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <NavLinks pathname={pathname} onNavigate={() => setOpen(false)} />
        <SidebarFooter onNavigate={() => setOpen(false)} />
      </div>
    </>
  );
}
