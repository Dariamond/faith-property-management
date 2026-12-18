export type Listing = "For Sale" | "For Rent";

export type PropertyType = "House" | "Apartment" | "Land" | "Commercial";

export interface Property {
  id: string;
  title: string;
  price: string;
  location: string;
  type: PropertyType;
  listing: Listing;
  beds?: number;
  baths?: number;
  area: string;
  image: string;
}

/**
 * Seed listings for Phase 1. In Phase 2 these come from the database
 * (Prisma + Supabase Postgres) and are managed from the admin dashboard.
 */
export const properties: Property[] = [
  {
    id: "lekki-4bed-duplex",
    title: "4 Bedroom Detached Duplex",
    price: "$485,000",
    location: "Lincoln Park, Chicago",
    type: "House",
    listing: "For Sale",
    beds: 4,
    baths: 5,
    area: "3,200 sqft",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "vi-3bed-apartment",
    title: "3 Bedroom Luxury Apartment",
    price: "$320,000",
    location: "River North, Chicago",
    type: "Apartment",
    listing: "For Sale",
    beds: 3,
    baths: 3,
    area: "1,800 sqft",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "ibeju-residential-land",
    title: "Residential Development Land",
    price: "$85,000",
    location: "Naperville, IL",
    type: "Land",
    listing: "For Sale",
    area: "6,500 sqft",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "abuja-office-space",
    title: "Premium Office Space",
    price: "$36,000 /year",
    location: "The Loop, Chicago",
    type: "Commercial",
    listing: "For Rent",
    area: "4,500 sqft",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=85",
  },
];
