import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import Icon from "@/components/Icon";
import { PageBanner } from "@/components/PageBanner";
import { ContactCTA } from "@/components/ContactCTA";
import { PropertyGallery } from "@/components/PropertyGallery";
import { getPropertyBySlug } from "@/lib/properties";
import { siteConfig, whatsappPropertyLink } from "@/config/site";

type Params = { slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  if (!property) return { title: `Property not found — ${siteConfig.shortName}` };
  return {
    title: `${property.title} — ${siteConfig.shortName}`,
    description: property.description || `${property.title} in ${property.location}`,
  };
}

export default async function PropertyDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  if (!property) notFound();

  const isRental = property.listing === "For Rent" || property.listing === "Rent-to-Own";
  const mailSubject = encodeURIComponent(`Enquiry: ${property.title}`);

  const facts: { label: string; value: string }[] = [
    { label: "Type", value: property.type },
    ...(property.beds != null ? [{ label: "Beds", value: String(property.beds) }] : []),
    ...(property.baths != null ? [{ label: "Baths", value: String(property.baths) }] : []),
    ...(property.area ? [{ label: "Area", value: property.area }] : []),
  ];

  return (
    <SiteShell>
      <PageBanner
        title={property.title}
        crumbs={[{ label: "Properties", href: "/properties" }, { label: property.title }]}
      />

      <section className="py-[50px]">
        <div className="container-brand grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr]">
          <PropertyGallery images={property.images} title={property.title} />

          <div className="rounded-brand border border-[#edf0f2] bg-white p-6 shadow-card">
            <span className="inline-block rounded-[7px] bg-[#2cbf70] px-[10px] py-[5px] text-[11px] font-black text-white">
              {property.listing}
            </span>
            <div className="mt-3 text-[28px] font-black text-navy">{property.price}</div>
            <div className="mt-1 flex items-center gap-1 text-sm text-muted"><Icon name="pin" className="h-4 w-4" /> {property.location}</div>

            <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-[#edf0f2] pt-5 text-sm">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-xs text-muted">{f.label}</dt>
                  <dd className="font-bold text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>

            {property.description && (
              <p className="mt-5 whitespace-pre-line border-t border-[#edf0f2] pt-5 text-sm leading-relaxed text-ink">
                {property.description}
              </p>
            )}

            <div className="mt-6 flex flex-col gap-3">
              <a
                href={whatsappPropertyLink(property.title, property.price)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-[10px] bg-[#25D366] px-4 py-3 text-sm font-extrabold text-white transition hover:brightness-95"
              >
                Contact on WhatsApp
              </a>
              <a
                href={`mailto:${siteConfig.supportEmail}?subject=${mailSubject}`}
                className="btn btn-outline !border-[#dfe5ea] !text-ink text-center"
              >
                {isRental ? "Apply for this rental" : "Email us"}
              </a>
            </div>
          </div>
        </div>
      </section>

      <ContactCTA heading="Interested in this property? Talk to our team." />
    </SiteShell>
  );
}
