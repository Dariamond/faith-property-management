import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { PageBanner } from "@/components/PageBanner";
import { ContactForm } from "@/components/forms/ContactForm";
import { siteConfig, whatsappLink } from "@/config/site";

export const metadata: Metadata = {
  title: `Contact Us | ${siteConfig.shortName}`,
  description:
    "Send Faith Property Management International a message or reach the team directly by phone, email or WhatsApp.",
};

export default function ContactPage() {
  return (
    <SiteShell>
      <PageBanner
        title="Contact Us"
        subtitle="Send us a message and we'll get back to you — or reach the team directly."
        crumbs={[{ label: "Contact Us" }]}
      />

      <section className="py-[60px]">
        <div className="container-brand grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <div className="kicker">Get in Touch</div>
            <h2 className="mt-2 text-[28px] font-black tracking-[-0.5px]">
              We&apos;re here to help
            </h2>
            <p className="mt-3 text-[15px] text-muted">
              Whether you&apos;re listing a property, applying to rent or just have a
              question, send us a message and a member of our team will respond.
            </p>

            <ul className="mt-6 space-y-4 text-[14px]">
              <li className="flex flex-col gap-1">
                <span className="text-[12px] font-bold uppercase tracking-wide text-muted">
                  Phone
                </span>
                <span className="font-black text-navy">{siteConfig.phoneDisplay}</span>
              </li>
              <li className="flex flex-col gap-1">
                <span className="text-[12px] font-bold uppercase tracking-wide text-muted">
                  Email
                </span>
                <a href={`mailto:${siteConfig.supportEmail}`} className="text-gold-dark underline">
                  {siteConfig.supportEmail}
                </a>
              </li>
              <li className="flex flex-col gap-1">
                <span className="text-[12px] font-bold uppercase tracking-wide text-muted">
                  WhatsApp
                </span>
                <a
                  href={whatsappLink(`Hello ${siteConfig.name}, I'd like to speak with an agent.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold-dark underline"
                >
                  Chat with an agent on WhatsApp
                </a>
              </li>
              <li className="flex flex-col gap-1">
                <span className="text-[12px] font-bold uppercase tracking-wide text-muted">
                  Location
                </span>
                <span className="text-ink">{siteConfig.location}</span>
              </li>
            </ul>
          </div>

          <ContactForm />
        </div>
      </section>
    </SiteShell>
  );
}
