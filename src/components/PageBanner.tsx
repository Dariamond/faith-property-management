import Link from "next/link";

interface Crumb {
  label: string;
  href?: string;
}

export function PageBanner({
  title,
  subtitle,
  crumbs = [],
}: {
  title: string;
  subtitle?: string;
  crumbs?: Crumb[];
}) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div
        className="absolute inset-0 -z-10 bg-cover bg-center opacity-30"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80')",
        }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/90 to-navy/70" />

      <div className="container-brand py-14 md:py-20">
        <nav className="mb-3 flex flex-wrap items-center gap-2 text-xs text-[#aebbc5]">
          <Link href="/" className="hover:text-gold">
            Home
          </Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-2">
              <span>/</span>
              {c.href ? (
                <Link href={c.href} className="hover:text-gold">
                  {c.label}
                </Link>
              ) : (
                <span className="text-gold">{c.label}</span>
              )}
            </span>
          ))}
        </nav>

        <h1 className="max-w-[760px] text-[clamp(30px,5vw,46px)] font-black leading-[1.08] tracking-[-1px]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 max-w-[640px] text-[15px] text-[#cdd8df]">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
