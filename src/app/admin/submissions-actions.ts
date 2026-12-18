"use server";

import { revalidatePath } from "next/cache";
import { prisma, isDbConfigured } from "@/lib/prisma";
import {
  ApplicationStatus,
  MaintenanceStatus,
  PaymentStatus,
  InquiryStatus,
} from "@prisma/client";

export async function setApplicationStatus(id: string, status: ApplicationStatus) {
  if (!isDbConfigured) return;
  await prisma.rentalApplication.update({ where: { id }, data: { status } });
  revalidatePath("/admin/applications");
}

export async function setMaintenanceStatus(id: string, status: MaintenanceStatus) {
  if (!isDbConfigured) return;
  await prisma.maintenanceRequest.update({ where: { id }, data: { status } });
  revalidatePath("/admin/maintenance");
}

export async function setPaymentStatus(id: string, status: PaymentStatus) {
  if (!isDbConfigured) return;
  await prisma.payment.update({ where: { id }, data: { status } });
  revalidatePath("/admin/payments");
}

export async function setInquiryStatus(id: string, status: InquiryStatus) {
  if (!isDbConfigured) return;
  await prisma.inquiry.update({ where: { id }, data: { status } });
  revalidatePath("/admin/inquiries");
}
