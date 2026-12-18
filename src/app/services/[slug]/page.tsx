import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { PageBanner } from "@/components/PageBanner";
import { ContactCTA } from "@/components/ContactCTA";
import { services, serviceSlugs } from "@/data/services";
import { siteConfig } from "@/config/site";
import Icon from "@/components/Icon";

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services[slug];
  if (!service) return { title: "Service — " + siteConfig.shortName };
  return {
    title: `${service.name} — ${siteConfig.shortName}`,
    description: service.tagline,
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services[slug];
  if (!service) notFound();

  return (
    <SiteShell>
      <PageBanner
        title={service.name}
        subtitle={service.tagline}
        crumbs={[{ label: "Services" }, { label: service.name }]}
      />

      {/* Overview */}
      <section className="py-[70px]">
        <div className="container-brand grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div
            className="min-h-[300px] rounded-brand bg-cover bg-center shadow-card"
            style={{ backgroundImage: `url('${service.image}')` }}
          />
          <div>
            <div className="kicker">Overview</div>
            <h2 className="mt-2 text-[30px] font-black leading-[1.15] tracking-[-0.5px]">
              {service.tagline}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">{service.intro}</p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-mist py-[70px]">
        <div className="container-brand">
          <div className="mb-8 text-center">
            <div className="kicker">How It Works</div>
            <h2 className="mt-2 text-[30px] font-black tracking-[-0.5px]">
              A Clear, Guided Process
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
            {service.steps.map((step) => (
              <div
                key={step.title}
                className="rounded-brand border border-[#edf0f2] bg-white p-6 shadow-card"
              >
                <h3 className="text-[16px] font-black text-navy">{step.title}</h3>
                <p className="mt-2 text-[13px] text-muted">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-[70px]">
        <div className="container-brand">
          <div className="mb-8">
            <div className="kicker">Why Choose Us</div>
            <h2 className="mt-2 text-[30px] font-black tracking-[-0.5px]">
              What You Gain
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {service.benefits.map((b) => (
              <div
                key={b}
                className="flex items-center gap-3 rounded-brand border border-[#edf0f2] bg-white p-4 shadow-card"
              >
                <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-gold/15 text-gold">
                  <Icon name="check" className="h-4 w-4" />
                </span>
                <span className="text-[14px] font-semibold text-ink">{b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA
        heading={`Ready to get started with ${service.name}?`}
        message={service.cta}
      />
    </SiteShell>
  );
}
