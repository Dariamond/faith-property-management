"use server";

import { submitMaintenanceRequest } from "@/app/actions";

export async function submitTenantMaintenance(formData: FormData): Promise<void> {
  await submitMaintenanceRequest(formData);
}
