import Link from "next/link";
import { getFeaturedProperties } from "@/lib/properties";
import { PropertyCard } from "./PropertyCard";

export async function FeaturedProperties() {
  const properties = (await getFeaturedProperties()).slice(0, 4);

  return (
    <section id="properties" className="py-[90px]">
      <div className="container-brand">
        <div className="mb-[30px] flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="kicker">Featured Properties</div>
            <h2 className="mt-[7px] text-[34px] font-black leading-[1.1] tracking-[-1px]">
              Explore Our Top Listings
            </h2>
            <p className="text-sm text-muted">Handpicked properties, verified and ready for you.</p>
          </div>
          <Link href="/properties" className="text-[13px] font-black text-gold-dark">
            View All Properties →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
          {properties.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
