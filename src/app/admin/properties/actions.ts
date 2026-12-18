"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma, isDbConfigured } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-guard";
import { Listing, PropertyType, PropertyStatus } from "@prisma/client";

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

function parseForm(data: FormData) {
  const title = String(data.get("title") ?? "").trim();
  const images = String(data.get("images") ?? "")
    .split(/[\n,]/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 12);

  const beds = data.get("beds") ? Number(data.get("beds")) : null;
  const baths = data.get("baths") ? Number(data.get("baths")) : null;

  return {
    title,
    description: String(data.get("description") ?? "").trim() || null,
    priceAmount: Number(data.get("priceAmount") ?? 0),
    pricePeriod: String(data.get("pricePeriod") ?? "").trim() || null,
    listing: (data.get("listing") as Listing) ?? Listing.FOR_SALE,
    type: (data.get("type") as PropertyType) ?? PropertyType.HOUSE,
    status: (data.get("status") as PropertyStatus) ?? PropertyStatus.AVAILABLE,
    featured: data.get("featured") != null,
    beds: Number.isFinite(beds as number) ? beds : null,
    baths: Number.isFinite(baths as number) ? baths : null,
    area: String(data.get("area") ?? "").trim() || null,
    location: String(data.get("location") ?? "").trim(),
    address: String(data.get("address") ?? "").trim() || null,
    images,
    ownerWhatsapp: String(data.get("ownerWhatsapp") ?? "").trim() || null,
  };
}

export async function createProperty(formData: FormData): Promise<void> {
  await requireAdmin();
  if (!isDbConfigured) redirect("/admin/properties?error=nodb");

  const parsed = parseForm(formData);
  if (!parsed.title || !parsed.location || !parsed.priceAmount) {
    redirect("/admin/properties/new?error=missing");
  }

  let slug = slugify(parsed.title);
  // Ensure unique slug
  const existing = await prisma.property.findUnique({ where: { slug } });
  if (existing) slug = `${slug}-${Date.now().toString(36).slice(-4)}`;

  await prisma.property.create({ data: { ...parsed, slug } });

  revalidatePath("/admin/properties");
  revalidatePath("/properties");
  revalidatePath("/");
  redirect("/admin/properties?created=1");
}

export async function updateProperty(id: string, formData: FormData): Promise<void> {
  await requireAdmin();
  if (!isDbConfigured) redirect("/admin/properties?error=nodb");

  const parsed = parseForm(formData);
  if (!parsed.title || !parsed.location || !parsed.priceAmount) {
    redirect(`/admin/properties/${id}/edit?error=missing`);
  }

  await prisma.property.update({ where: { id }, data: parsed });

  revalidatePath("/admin/properties");
  revalidatePath("/properties");
  revalidatePath("/");
  redirect("/admin/properties?updated=1");
}

export async function deleteProperty(id: string): Promise<void> {
  await requireAdmin();
  if (!isDbConfigured) redirect("/admin/properties?error=nodb");

  await prisma.property.delete({ where: { id } });

  revalidatePath("/admin/properties");
  revalidatePath("/properties");
  revalidatePath("/");
  redirect("/admin/properties?deleted=1");
}
