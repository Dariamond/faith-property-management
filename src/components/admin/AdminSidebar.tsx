"use client";

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import Icon from "@/components/Icon";

const NAV = [
  { label: "Dashboard", href: "/admin", icon: "grid" },
  { label: "Properties", href: "/admin/properties", icon: "home" },
  { label: "Applications", href: "/admin/applications", icon: "doc" },
  { label: "Maintenance", href: "/admin/maintenance", icon: "wrench" },
  { label: "Payments", href: "/admin/payments", icon: "card" },
  { label: "Inquiries", href: "/admin/inquiries", icon: "mail" },
  { label: "Users", href: "/admin/users", icon: "user" },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-screen w-[240px] flex-none flex-col bg-navy p-5 text-white md:flex">
      <Link href="/admin" className="mb-8 flex items-center gap-2 font-black">
        <span className="grid h-9 w-9 place-items-center rounded-[10px] border-2 border-gold text-gold">
          <Icon name="home" className="h-5 w-5" />
        </span>
        <span className="leading-tight">
          Faith PMI
          <small className="block text-[9px] tracking-[2px] text-[#aebbc5]">ADMIN</small>
        </span>
      </Link>

      <nav className="flex flex-1 flex-col gap-1">
        {NAV.map((item) => {
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-[10px] px-3 py-[10px] text-[13px] transition ${
                active ? "bg-gold text-[#17202a] font-extrabold" : "text-[#dbe4ea] hover:bg-white/10"
              }`}
            >
              <Icon name={item.icon} className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-4 border-t border-white/10 pt-4">
        <Link href="/" className="block py-2 text-[12px] text-[#aebbc5] hover:text-gold">
          ← View website
        </Link>
        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="w-full rounded-[10px] bg-white/10 py-2 text-[13px] font-bold hover:bg-white/20"
        >
          Log out
        </button>
      </div>
    </aside>
  );
}
