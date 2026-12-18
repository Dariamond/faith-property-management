import Link from "next/link";
import { Label, TextInput, TextArea, Select } from "@/components/forms/Field";
import { ImageUploader } from "@/components/admin/ImageUploader";

export interface PropertyFormValues {
  title?: string;
  description?: string | null;
  priceAmount?: number | string;
  pricePeriod?: string | null;
  listing?: string;
  type?: string;
  status?: string;
  featured?: boolean;
  beds?: number | null;
  baths?: number | null;
  area?: string | null;
  location?: string;
  address?: string | null;
  images?: string[];
  ownerWhatsapp?: string | null;
}

export function PropertyForm({
  action,
  values = {},
  submitLabel,
}: {
  action: (formData: FormData) => void;
  values?: PropertyFormValues;
  submitLabel: string;
}) {
  return (
    <form action={action} className="space-y-6">
      <section className="rounded-brand border border-[#edf0f2] bg-white p-6 shadow-card">
        <h2 className="mb-4 text-[15px] font-black text-navy">Basic details</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Label htmlFor="title" required>Title</Label>
            <TextInput id="title" name="title" required defaultValue={values.title ?? ""} />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="description">Description</Label>
            <TextArea id="description" name="description" defaultValue={values.description ?? ""} />
          </div>
          <div>
            <Label htmlFor="location" required>Location</Label>
            <TextInput id="location" name="location" required defaultValue={values.location ?? ""} placeholder="e.g. Lincoln Park, Chicago" />
          </div>
          <div>
            <Label htmlFor="address">Full address</Label>
            <TextInput id="address" name="address" defaultValue={values.address ?? ""} />
          </div>
        </div>
      </section>

      <section className="rounded-brand border border-[#edf0f2] bg-white p-6 shadow-card">
        <h2 className="mb-4 text-[15px] font-black text-navy">Pricing & type</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="priceAmount" required>Price ($)</Label>
            <TextInput id="priceAmount" name="priceAmount" type="number" min={0} required defaultValue={values.priceAmount ?? ""} />
          </div>
          <div>
            <Label htmlFor="pricePeriod">Price period (for rentals)</Label>
            <Select id="pricePeriod" name="pricePeriod" defaultValue={values.pricePeriod ?? ""}>
              <option value="">One-off (for sale)</option>
              <option value="year">per year</option>
              <option value="month">per month</option>
            </Select>
          </div>
          <div>
            <Label htmlFor="listing" required>Listing</Label>
            <Select id="listing" name="listing" defaultValue={values.listing ?? "FOR_SALE"}>
              <option value="FOR_SALE">For Sale</option>
              <option value="FOR_RENT">For Rent</option>
              <option value="RENT_TO_OWN">Rent-to-Own</option>
            </Select>
          </div>
          <div>
            <Label htmlFor="type" required>Property type</Label>
            <Select id="type" name="type" defaultValue={values.type ?? "HOUSE"}>
              <option value="HOUSE">House</option>
              <option value="APARTMENT">Apartment</option>
              <option value="LAND">Land</option>
              <option value="COMMERCIAL">Commercial</option>
            </Select>
          </div>
          <div>
            <Label htmlFor="status" required>Status</Label>
            <Select id="status" name="status" defaultValue={values.status ?? "AVAILABLE"}>
              <option value="DRAFT">Draft (hidden)</option>
              <option value="AVAILABLE">Available</option>
              <option value="UNDER_OFFER">Under offer</option>
              <option value="SOLD">Sold</option>
              <option value="RENTED">Rented</option>
            </Select>
          </div>
          <div className="flex items-end">
            <label className="flex items-center gap-2 text-sm font-semibold">
              <input type="checkbox" name="featured" defaultChecked={values.featured ?? false} className="h-4 w-4 accent-gold" />
              Feature on homepage
            </label>
          </div>
        </div>
      </section>

      <section className="rounded-brand border border-[#edf0f2] bg-white p-6 shadow-card">
        <h2 className="mb-4 text-[15px] font-black text-navy">Specs & media</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <Label htmlFor="beds">Beds</Label>
            <TextInput id="beds" name="beds" type="number" min={0} defaultValue={values.beds ?? ""} />
          </div>
          <div>
            <Label htmlFor="baths">Baths</Label>
            <TextInput id="baths" name="baths" type="number" min={0} defaultValue={values.baths ?? ""} />
          </div>
          <div>
            <Label htmlFor="area">Area</Label>
            <TextInput id="area" name="area" defaultValue={values.area ?? ""} placeholder="e.g. 350 sqm" />
          </div>
          <div className="sm:col-span-3">
            <ImageUploader initial={values.images ?? []} />
          </div>
          <div className="sm:col-span-3">
            <Label htmlFor="ownerWhatsapp">Owner WhatsApp (optional, overrides default)</Label>
            <TextInput id="ownerWhatsapp" name="ownerWhatsapp" defaultValue={values.ownerWhatsapp ?? ""} placeholder="2348012345678" />
          </div>
        </div>
      </section>

      <div className="flex gap-3">
        <button type="submit" className="btn btn-gold">{submitLabel}</button>
        <Link href="/admin/properties" className="btn btn-outline !border-[#dfe5ea] !text-ink">
          Cancel
        </Link>
      </div>
    </form>
  );
}
