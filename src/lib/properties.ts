import { prisma, isDbConfigured } from "@/lib/prisma";
import { properties as seedProperties, type Property as SeedProperty } from "@/data/properties";

/**
 * Normalised property shape used by the public UI, independent of whether
 * the data came from the database or the seed fallback.
 */
export interface PropertyView {
  id: string;
  slug: string;
  title: string;
  price: string;
  location: string;
  type: string;
  listing: string;
  beds?: number | null;
  baths?: number | null;
  area?: string | null;
  /** Cover image (first of `images`). */
  image: string;
  images: string[];
  description?: string | null;
}

const LISTING_LABEL: Record<string, string> = {
  FOR_SALE: "For Sale",
  FOR_RENT: "For Rent",
  RENT_TO_OWN: "Rent-to-Own",
};

const TYPE_LABEL: Record<string, string> = {
  HOUSE: "House",
  APARTMENT: "Apartment",
  LAND: "Land",
  COMMERCIAL: "Commercial",
};

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=80";

function formatPrice(amount: number, currency: string, period?: string | null): string {
  const n = new Intl.NumberFormat("en-US").format(amount);
  const symbol = currency === "USD" ? "$" : `${currency} `;
  return period ? `${symbol}${n} /${period}` : `${symbol}${n}`;
}

function fromSeed(p: SeedProperty): PropertyView {
  return {
    id: p.id,
    slug: p.id,
    title: p.title,
    price: p.price,
    location: p.location,
    type: p.type,
    listing: p.listing,
    beds: p.beds ?? null,
    baths: p.baths ?? null,
    area: p.area,
    image: p.image,
    images: [p.image],
  };
}

function fromRow(r: {
  id: string;
  slug: string;
  title: string;
  priceAmount: unknown;
  currency: string;
  pricePeriod: string | null;
  location: string;
  type: string;
  listing: string;
  beds: number | null;
  baths: number | null;
  area: string | null;
  images: string[];
  description: string | null;
}): PropertyView {
  const images = r.images.length > 0 ? r.images : [FALLBACK_IMAGE];
  return {
    id: r.id,
    slug: r.slug,
    title: r.title,
    price: formatPrice(Number(r.priceAmount), r.currency, r.pricePeriod),
    location: r.location,
    type: TYPE_LABEL[r.type] ?? r.type,
    listing: LISTING_LABEL[r.listing] ?? r.listing,
    beds: r.beds,
    baths: r.baths,
    area: r.area,
    image: images[0],
    images,
    description: r.description,
  };
}

const SEED_VIEWS: PropertyView[] = seedProperties.map(fromSeed);

/** All listings. Falls back to seed data when the DB is not configured. */
export async function getProperties(): Promise<PropertyView[]> {
  if (!isDbConfigured) return SEED_VIEWS;
  try {
    const rows = await prisma.property.findMany({
      where: { status: { in: ["AVAILABLE", "UNDER_OFFER"] } },
      orderBy: { createdAt: "desc" },
    });
    return rows.map(fromRow);
  } catch (err) {
    console.error("getProperties failed, using seed fallback", err);
    return SEED_VIEWS;
  }
}

/** Featured listings for the home page. */
export async function getFeaturedProperties(): Promise<PropertyView[]> {
  if (!isDbConfigured) return SEED_VIEWS;
  try {
    const rows = await prisma.property.findMany({
      where: { featured: true, status: { in: ["AVAILABLE", "UNDER_OFFER"] } },
      orderBy: { createdAt: "desc" },
      take: 8,
    });
    if (rows.length === 0) return (await getProperties()).slice(0, 4);
    return rows.map(fromRow);
  } catch (err) {
    console.error("getFeaturedProperties failed, using seed fallback", err);
    return SEED_VIEWS;
  }
}

/** A single listing by slug (with all images), or null if not found. */
export async function getPropertyBySlug(slug: string): Promise<PropertyView | null> {
  const seed = SEED_VIEWS.find((p) => p.slug === slug) ?? null;
  if (!isDbConfigured) return seed;
  try {
    const row = await prisma.property.findUnique({ where: { slug } });
    if (!row || !["AVAILABLE", "UNDER_OFFER"].includes(row.status)) return null;
    return fromRow(row);
  } catch (err) {
    console.error("getPropertyBySlug failed, using seed fallback", err);
    return seed;
  }
}
