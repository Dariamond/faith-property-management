import { AdminPageHeader, DbNotice } from "@/components/admin/ui";
import { PropertyForm } from "@/components/admin/PropertyForm";
import { createProperty } from "../actions";
import { isDbConfigured } from "@/lib/prisma";

export default function NewPropertyPage() {
  return (
    <div>
      <AdminPageHeader title="Add Property" subtitle="Create a new listing." />
      {!isDbConfigured && <DbNotice />}
      <PropertyForm action={createProperty} submitLabel="Create Property" />
    </div>
  );
}
