import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { PageBanner } from "@/components/PageBanner";
import { PropertyCard } from "@/components/home/PropertyCard";
import { ContactCTA } from "@/components/ContactCTA";
import { getProperties } from "@/lib/properties";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Properties — ${siteConfig.shortName}`,
  description: "Browse homes, apartments, land and commercial property for sale and rent.",
};

export default async function PropertiesPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; listing?: string }>;
}) {
  const { type, listing } = await searchParams;
  const all = await getProperties();

  const filtered = all.filter((p) => {
    const typeOk = !type || p.type.toLowerCase() === type.toLowerCase();
    const listingOk = !listing || p.listing.toLowerCase() === listing.toLowerCase();
    return typeOk && listingOk;
  });

  return (
    <SiteShell>
      <PageBanner
        title="Our Properties"
        subtitle="Browse our verified listings — homes, apartments, land and commercial spaces."
        crumbs={[{ label: "Properties" }]}
      />

      <section className="py-[60px]">
        <div className="container-brand">
          <p className="mb-6 text-sm text-muted">
            Showing <b className="text-ink">{filtered.length}</b>{" "}
            {filtered.length === 1 ? "property" : "properties"}.
          </p>

          {filtered.length === 0 ? (
            <div className="rounded-brand border border-[#edf0f2] bg-white p-10 text-center text-muted shadow-card">
              No properties match your filters yet. Please check back soon.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          )}
        </div>
      </section>

      <ContactCTA heading="Can't find what you're looking for?" />
    </SiteShell>
  );
}
