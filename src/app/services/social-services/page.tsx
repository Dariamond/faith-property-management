import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { PageBanner } from "@/components/PageBanner";
import { ContactCTA } from "@/components/ContactCTA";
import { siteConfig, whatsappLink } from "@/config/site";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: `Social Services — ${siteConfig.shortName}`,
  description:
    "Providing school supplies and non-perishable goods to communities in Africa, India and the Caribbean Islands.",
};

/*
 * CONTENT THE CLIENT SHOULD SUPPLY LATER:
 * - Real photos from outreach efforts (replace the gradient/emoji headers on region cards)
 * - Impact figures (items delivered, communities reached) if he wants to publish them
 * - How donations work (what is accepted, drop-off/shipping details, partner organisations)
 * - Any region-specific details or stories he is happy to share publicly
 */

const REGIONS = [
  {
    name: "Africa",
    icon: "globe",
    gradient: "from-navy to-[#1d4a3a]",
    desc: "Supporting children and families with the basics that help students learn and households get by.",
  },
  {
    name: "India",
    icon: "globe",
    gradient: "from-navy to-[#5a3a14]",
    desc: "Helping students and families in need with school materials and essential food items.",
  },
  {
    name: "Caribbean Islands",
    icon: "globe",
    gradient: "from-navy to-[#14515a]",
    desc: "Reaching island communities with school supplies and pantry staples where they are needed.",
  },
];

const PROVIDES = [
  {
    icon: "book",
    title: "School Supplies",
    desc: "Items students need in the classroom, so that lack of materials does not hold back their education.",
  },
  {
    icon: "grid",
    title: "Non-Perishable Goods",
    desc: "Shelf-stable food items that families can store and rely on.",
  },
];

const waHref = whatsappLink(
  `Hello ${siteConfig.name}, I would like to support your Social Services initiative. Please share how I can help.`
);
const mailHref = `mailto:${siteConfig.supportEmail}?subject=${encodeURIComponent(
  "Supporting Social Services"
)}`;

export default function SocialServicesPage() {
  return (
    <SiteShell>
      <PageBanner
        title="Social Services"
        subtitle="Giving back to communities in need, one school bag and one meal at a time."
        crumbs={[{ label: "Services" }, { label: "Social Services" }]}
      />

      {/* Mission */}
      <section className="py-[70px]">
        <div className="container-brand mx-auto max-w-[820px] text-center">
          <div className="kicker">Our Mission</div>
          <h2 className="mt-2 text-[30px] font-black leading-[1.15] tracking-[-0.5px]">
            Giving Back Beyond Property
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            Beyond property, {siteConfig.name} is committed to giving back. Through our Social
            Services efforts, we provide school supplies and non-perishable goods to residents
            and communities in Africa, India and the Caribbean Islands.
          </p>
        </div>
      </section>

      {/* Where we serve */}
      <section className="bg-mist py-[70px]">
        <div className="container-brand">
          <div className="mb-8 text-center">
            <div className="kicker">Where We Serve</div>
            <h2 className="mt-2 text-[30px] font-black tracking-[-0.5px]">
              Three Regions, One Commitment
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-[18px] md:grid-cols-3">
            {REGIONS.map((r) => (
              <div
                key={r.name}
                className="overflow-hidden rounded-brand border border-[#edf0f2] bg-white shadow-card"
              >
                <div
                  className={`grid h-[150px] place-items-center bg-gradient-to-br ${r.gradient} text-gold`}
                  aria-hidden="true"
                >
                  <Icon name={r.icon} className="h-16 w-16" />
                </div>
                <div className="p-6">
                  <h3 className="text-[19px] font-black text-navy">{r.name}</h3>
                  <p className="mt-2 text-sm text-muted">{r.desc}</p>
                  <ul className="mt-4 space-y-2">
                    {["School supplies", "Non-perishable goods"].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-[14px] font-semibold text-ink">
                        <span className="grid h-6 w-6 flex-none place-items-center rounded-full bg-gold/15 text-[12px] font-black text-gold-dark">
                          ✓
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What we provide */}
      <section className="py-[70px]">
        <div className="container-brand">
          <div className="mb-8 text-center">
            <div className="kicker">What We Provide</div>
            <h2 className="mt-2 text-[30px] font-black tracking-[-0.5px]">
              Essentials That Make a Difference
            </h2>
          </div>
          <div className="mx-auto grid max-w-[820px] grid-cols-1 gap-[18px] sm:grid-cols-2">
            {PROVIDES.map((p) => (
              <div
                key={p.title}
                className="rounded-brand border border-[#edf0f2] bg-white p-7 shadow-card"
              >
                <div className="grid h-[54px] w-[54px] place-items-center rounded-[14px] bg-gold/15 text-gold">
                  <Icon name={p.icon} className="h-7 w-7" />
                </div>
                <h3 className="mt-5 text-[19px] font-black">{p.title}</h3>
                <p className="mt-2 text-sm text-muted">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How you can help */}
      <section className="bg-mist py-[70px]">
        <div className="container-brand mx-auto max-w-[760px] text-center">
          <div className="kicker">How You Can Help</div>
          <h2 className="mt-2 text-[30px] font-black tracking-[-0.5px]">
            Join Us in Giving Back
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            If you would like to support our Social Services efforts or learn more about how to
            get involved, get in touch with us and we will share the details.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
              Message Us on WhatsApp
            </a>
            <a href={mailHref} className="btn btn-outline">
              Email Us
            </a>
          </div>
        </div>
      </section>

      <ContactCTA
        heading="Want to support our Social Services efforts?"
        message="Reach out to learn more about our work in Africa, India and the Caribbean, and how you can be part of it."
      />
    </SiteShell>
  );
}
