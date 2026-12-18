import { notFound } from "next/navigation";
import { prisma, isDbConfigured } from "@/lib/prisma";
import { AdminPageHeader, DbNotice } from "@/components/admin/ui";
import { PropertyForm } from "@/components/admin/PropertyForm";
import { updateProperty } from "../../actions";

export default async function EditPropertyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (!isDbConfigured) {
    return (
      <div>
        <AdminPageHeader title="Edit Property" />
        <DbNotice />
      </div>
    );
  }

  const property = await prisma.property.findUnique({ where: { id } });
  if (!property) notFound();

  const action = updateProperty.bind(null, id);

  return (
    <div>
      <AdminPageHeader title="Edit Property" subtitle={property.title} />
      <PropertyForm
        action={action}
        submitLabel="Save Changes"
        values={{
          title: property.title,
          description: property.description,
          priceAmount: Number(property.priceAmount),
          pricePeriod: property.pricePeriod,
          listing: property.listing,
          type: property.type,
          status: property.status,
          featured: property.featured,
          beds: property.beds,
          baths: property.baths,
          area: property.area,
          location: property.location,
          address: property.address,
          images: property.images,
          ownerWhatsapp: property.ownerWhatsapp,
        }}
      />
    </div>
  );
}
