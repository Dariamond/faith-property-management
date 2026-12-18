import Link from "next/link";

interface PortalFeature {
  icon: string;
  title: string;
  desc: string;
}

export function PortalLanding({
  intro,
  features,
  quickLinks,
}: {
  intro: string;
  features: PortalFeature[];
  quickLinks: { label: string; href: string }[];
}) {
  return (
    <section className="py-[60px]">
      <div className="container-brand">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
          {/* Features */}
          <div>
            <p className="max-w-[560px] text-[15px] text-muted">{intro}</p>
            <div className="mt-8 grid grid-cols-1 gap-[18px] sm:grid-cols-2">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="rounded-brand border border-[#edf0f2] bg-white p-6 shadow-card"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-[12px] bg-gold/15 text-xl">
                    {f.icon}
                  </span>
                  <h3 className="mt-4 text-[16px] font-black">{f.title}</h3>
                  <p className="mt-1 text-[13px] text-muted">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Sign-in gate */}
          <aside className="h-fit rounded-brand border border-[#edf0f2] bg-navy p-7 text-white shadow-card">
            <div className="kicker !text-gold">Portal Access</div>
            <h3 className="mt-2 text-[22px] font-black">Sign in to your account</h3>
            <p className="mt-2 text-[13px] text-[#c5d0d7]">
              Secure accounts and role-based access (admin, owner, tenant) arrive in Phase 3.
              You&apos;ll sign in here to manage everything.
            </p>

            <Link href="/login" className="btn btn-gold mt-5 w-full">
              Go to Login / Register
            </Link>

            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="mb-2 text-[12px] font-bold text-[#aebbc5]">Quick links</p>
              <div className="flex flex-col gap-2">
                {quickLinks.map((q) => (
                  <Link
                    key={q.label}
                    href={q.href}
                    className="text-[13px] text-[#dbe4ea] hover:text-gold"
                  >
                    → {q.label}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
