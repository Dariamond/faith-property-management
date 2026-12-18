import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { PageBanner } from "@/components/PageBanner";
import { ContactCTA } from "@/components/ContactCTA";
import { siteConfig } from "@/config/site";
import Icon from "@/components/Icon";
import { credentials, focusAreas } from "@/data/credentials";

export const metadata: Metadata = {
  title: `About Us | ${siteConfig.shortName}`,
  description:
    "Faith Property Management International LLC: licensed real estate brokerage experience since 2010, professional designations and a referral-based business model.",
};

export default function AboutPage() {
  return (
    <SiteShell>
      <PageBanner
        title="About Us"
        subtitle="Professional brokerage experience, specialised training and a referral-based approach."
        crumbs={[{ label: "About Us" }]}
      />

      <section className="py-[70px]">
        <div className="container-brand grid gap-10 lg:grid-cols-2">
          <div>
            <div className="eyebrow mb-3">Company Overview</div>
            <h2 className="mb-4 text-[32px] font-black leading-[1.1] tracking-[-1px] text-navy">
              Who We Are
            </h2>
            <p className="text-muted">
              {siteConfig.name} is a real estate-focused business built on professional
              brokerage experience and specialised training in property management, pricing
              strategy, short sales, foreclosure resources and commercial real estate
              practice.
            </p>
            <p className="mt-3 text-muted">
              We connect clients with relevant real estate opportunities and professional
              support through a referral-based model.
            </p>
          </div>
          <div>
            <div className="eyebrow mb-3">Professional Background</div>
            <h2 className="mb-4 text-[32px] font-black leading-[1.1] tracking-[-1px] text-navy">
              Licensed Broker Since 2010
            </h2>
            <p className="text-muted">
              The business is supported by a licensed real estate broker with professional
              brokerage experience dating from 2010. That experience is complemented by
              further education, designations and certifications across key areas of the
              industry.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-mist py-[70px]">
        <div className="container-brand">
          <div className="eyebrow mb-3">Credentials</div>
          <h2 className="mb-8 text-[32px] font-black leading-[1.1] tracking-[-1px] text-navy">
            Professional Credentials and Certifications
          </h2>
          <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {credentials.map((c) => (
              <li
                key={c.title}
                className="rounded-brand border-l-4 border-gold bg-white p-5 shadow-card"
              >
                <div className="text-xs font-bold uppercase tracking-wide text-gold-dark">
                  {c.date}
                </div>
                <div className="mt-1 font-black text-navy">{c.title}</div>
                {c.note && <div className="mt-1 text-sm text-muted">{c.note}</div>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-[70px]">
        <div className="container-brand grid gap-10 lg:grid-cols-2">
          <div>
            <div className="eyebrow mb-3">Business Model</div>
            <h2 className="mb-4 text-[32px] font-black leading-[1.1] tracking-[-1px] text-navy">
              Referral-Based
            </h2>
            <p className="text-muted">
              We operate through a referral-based business model centred on professional
              relationships, trusted introductions and connecting clients to suitable real
              estate resources and opportunities.
            </p>
          </div>
          <div>
            <div className="eyebrow mb-3">Professional Focus</div>
            <h2 className="mb-4 text-[32px] font-black leading-[1.1] tracking-[-1px] text-navy">
              Where We Work
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {focusAreas.map((f) => (
                <li key={f} className="flex gap-2 text-sm text-ink">
                  <span className="font-black text-gold-dark"><Icon name="check" className="h-4 w-4" /></span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-navy py-[60px] text-white">
        <div className="container-brand max-w-[820px] text-center">
          <div className="eyebrow mb-3">Business Statement</div>
          <p className="text-lg text-[#d6e0e6]">
            With a foundation in real estate brokerage and continued professional
            development, {siteConfig.name} is positioned to build trusted relationships and
            facilitate connections within the real estate market.
          </p>
        </div>
      </section>

      <ContactCTA
        heading="Talk to us about your real estate needs."
        message={`Hello ${siteConfig.name}, I'd like to learn more about your services.`}
      />
    </SiteShell>
  );
}
