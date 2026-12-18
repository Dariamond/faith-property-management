"use client";

import { useState } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";
import { Logo } from "./Logo";
import { MAIN_NAV, type NavItem } from "@/config/nav";

export function Header() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-40 bg-navy text-white">
      <nav className="container-brand flex h-[76px] items-center justify-between gap-6">
        <Logo />

        {/* Desktop nav */}
        <div className="hidden items-center gap-[22px] text-[13px] text-[#dbe4ea] lg:flex">
          {MAIN_NAV.map((item) => (
            <DesktopNavItem key={item.label} item={item} />
          ))}
        </div>

        <div className="flex items-center gap-[10px]">
          <Link href="/login" className="btn btn-outline hidden sm:inline-flex">
            <span className="text-gold"><Icon name="heart" className="inline h-3.5 w-3.5" /></span> Login / Register
          </Link>
          <Link href="/#contact" className="btn btn-gold">
            List Your Property
          </Link>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            className="text-[25px] text-white lg:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            ☰
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-white/10 bg-navy-700 lg:hidden">
          <div className="container-brand flex flex-col py-3 text-[14px] text-[#dbe4ea]">
            {MAIN_NAV.map((item) => (
              <div key={item.label}>
                {item.children ? (
                  <>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between py-2 text-left hover:text-gold"
                      onClick={() =>
                        setExpanded((v) => (v === item.label ? null : item.label))
                      }
                    >
                      {item.label}
                      <span className="text-xs">{expanded === item.label ? "▲" : "▼"}</span>
                    </button>
                    {expanded === item.label && (
                      <div className="ml-3 flex flex-col border-l border-white/10 pl-3">
                        {item.children.map((c) => (
                          <Link
                            key={c.label}
                            href={c.href}
                            className="py-[6px] text-[13px] text-[#b9c6cf] hover:text-gold"
                            onClick={() => setOpen(false)}
                          >
                            {c.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className="block py-2 hover:text-gold"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
            <Link
              href="/login"
              className="py-2 text-gold"
              onClick={() => setOpen(false)}
            >
              Login / Register
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function DesktopNavItem({ item }: { item: NavItem }) {
  if (!item.children) {
    return (
      <Link href={item.href} className="opacity-90 transition hover:text-gold">
        {item.label}
      </Link>
    );
  }

  return (
    <div className="group relative">
      <button className="flex items-center gap-1 opacity-90 transition group-hover:text-gold">
        {item.label}
        <span className="text-[9px]">▼</span>
      </button>

      {/* Dropdown */}
      <div className="invisible absolute left-1/2 top-full z-50 w-[300px] -translate-x-1/2 pt-3 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
        <div className="overflow-hidden rounded-[14px] border border-black/5 bg-white p-2 text-ink shadow-brand">
          {item.children.map((c) => (
            <Link
              key={c.label}
              href={c.href}
              className="block rounded-[10px] px-3 py-[10px] transition hover:bg-mist"
            >
              <span className="block text-[13px] font-extrabold">{c.label}</span>
              {c.desc && (
                <span className="block text-[11px] text-muted">{c.desc}</span>
              )}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
