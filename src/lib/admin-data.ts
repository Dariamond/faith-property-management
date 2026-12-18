import { prisma, isDbConfigured } from "@/lib/prisma";

export interface AdminStats {
  dbConnected: boolean;
  totalProperties: number;
  activeListings: number;
  pendingApplications: number;
  openMaintenance: number;
  totalPayments: number;
  newInquiries: number;
}

export async function getAdminStats(): Promise<AdminStats> {
  if (!isDbConfigured) {
    return {
      dbConnected: false,
      totalProperties: 0,
      activeListings: 0,
      pendingApplications: 0,
      openMaintenance: 0,
      totalPayments: 0,
      newInquiries: 0,
    };
  }

  try {
    const [
      totalProperties,
      activeListings,
      pendingApplications,
      openMaintenance,
      totalPayments,
      newInquiries,
    ] = await Promise.all([
      prisma.property.count(),
      prisma.property.count({ where: { status: "AVAILABLE" } }),
      prisma.rentalApplication.count({ where: { status: "PENDING" } }),
      prisma.maintenanceRequest.count({ where: { status: { in: ["OPEN", "IN_PROGRESS"] } } }),
      prisma.payment.count(),
      prisma.inquiry.count({ where: { status: "NEW" } }),
    ]);

    return {
      dbConnected: true,
      totalProperties,
      activeListings,
      pendingApplications,
      openMaintenance,
      totalPayments,
      newInquiries,
    };
  } catch (err) {
    console.error("getAdminStats failed", err);
    return {
      dbConnected: false,
      totalProperties: 0,
      activeListings: 0,
      pendingApplications: 0,
      openMaintenance: 0,
      totalPayments: 0,
      newInquiries: 0,
    };
  }
}
