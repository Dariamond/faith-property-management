import { PrismaClient, Listing, PropertyType, PropertyStatus, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const sampleProperties = [
  {
    slug: "bronzeville-duplex",
    title: "4 Bedroom Detached Duplex",
    priceAmount: 485_000,
    pricePeriod: null as string | null,
    listing: Listing.FOR_SALE,
    type: PropertyType.HOUSE,
    featured: true,
    beds: 4,
    baths: 5,
    area: "3,200 sqft",
    location: "Lincoln Park, Chicago",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85",
    ],
    description:
      "A spacious 4 bedroom detached duplex in a serviced estate, with modern finishes, ample parking and 24/7 security.",
  },
  {
    slug: "hyde-park-apartment",
    title: "3 Bedroom Luxury Apartment",
    priceAmount: 320_000,
    pricePeriod: null,
    listing: Listing.FOR_SALE,
    type: PropertyType.APARTMENT,
    featured: true,
    beds: 3,
    baths: 3,
    area: "1,800 sqft",
    location: "River North, Chicago",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
    ],
    description:
      "An elegant 3 bedroom apartment with premium fittings, fitted kitchen and a prime River North address.",
  },
  {
    slug: "south-shore-land",
    title: "Residential Development Land",
    priceAmount: 85_000,
    pricePeriod: null,
    listing: Listing.FOR_SALE,
    type: PropertyType.LAND,
    featured: true,
    beds: null,
    baths: null,
    area: "6,500 sqft",
    location: "Naperville, IL",
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=85",
    ],
    description:
      "Prime 500 sqm residential plot in a fast-developing corridor, with clean title and great appreciation potential.",
  },
  {
    slug: "loop-office-space",
    title: "Premium Office Space",
    priceAmount: 36_000,
    pricePeriod: "year",
    listing: Listing.FOR_RENT,
    type: PropertyType.COMMERCIAL,
    featured: true,
    beds: null,
    baths: null,
    area: "4,500 sqft",
    location: "The Loop, Chicago",
    images: [
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=85",
    ],
    description:
      "Grade-A office space in central Chicago with open-plan floors, lifts, backup power and secure parking.",
  },
];

async function main() {
  const adminEmail = "admin@faithpmi.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "change-me-to-a-strong-password";
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: { email: adminEmail, name: "Administrator", role: Role.ADMIN, passwordHash },
  });
  console.log(`✓ Admin user ready: ${adminEmail} (password from ADMIN_PASSWORD)`);

  // Sample owner + tenant for Phase 3 testing
  const ownerEmail = "owner@faithpmi.com";
  const ownerHash = await bcrypt.hash("OwnerPass123!", 10);
  await prisma.user.upsert({
    where: { email: ownerEmail },
    update: {},
    create: { email: ownerEmail, name: "Sample Owner", role: Role.OWNER, passwordHash: ownerHash },
  });
  console.log(`✓ Owner user ready: ${ownerEmail} / OwnerPass123!`);

  const tenantEmail = "tenant@faithpmi.com";
  const tenantHash = await bcrypt.hash("TenantPass123!", 10);
  await prisma.user.upsert({
    where: { email: tenantEmail },
    update: {},
    create: { email: tenantEmail, name: "Sample Tenant", role: Role.TENANT, passwordHash: tenantHash },
  });
  console.log(`✓ Tenant user ready: ${tenantEmail} / TenantPass123!`);

  // Properties
  await prisma.property.deleteMany({
    where: {
      slug: {
        in: ["lekki-4bed-duplex", "vi-3bed-apartment", "ibeju-residential-land", "abuja-office-space"],
      },
    },
  });
  for (const p of sampleProperties) {
    await prisma.property.upsert({
      where: { slug: p.slug },
      update: {
        title: p.title,
        description: p.description,
        priceAmount: p.priceAmount,
        pricePeriod: p.pricePeriod,
        listing: p.listing,
        type: p.type,
        featured: p.featured,
        beds: p.beds,
        baths: p.baths,
        area: p.area,
        location: p.location,
        currency: "USD",
      },
      create: {
        ...p,
        status: PropertyStatus.AVAILABLE,
        currency: "USD",
      },
    });
  }
  console.log(`✓ Seeded ${sampleProperties.length} properties`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
