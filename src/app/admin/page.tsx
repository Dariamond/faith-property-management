import { getAdminStats } from "@/lib/admin-data";
import { AdminPageHeader, StatCard, DbNotice, Card } from "@/components/admin/ui";
import Link from "next/link";

export default async function AdminDashboardPage() {
  const stats = await getAdminStats();

  return (
    <div>
      <AdminPageHeader
        title="Dashboard"
        subtitle="Overview of your properties, applications and activity."
      />

      {!stats.dbConnected && <DbNotice />}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        <StatCard label="Total Properties" value={stats.totalProperties} href="/admin/properties" />
        <StatCard label="Active Listings" value={stats.activeListings} href="/admin/properties" />
        <StatCard
          label="Pending Applications"
          value={stats.pendingApplications}
          href="/admin/applications"
          accent={stats.pendingApplications > 0}
        />
        <StatCard
          label="Open Maintenance"
          value={stats.openMaintenance}
          href="/admin/maintenance"
          accent={stats.openMaintenance > 0}
        />
        <StatCard label="Payments" value={stats.totalPayments} href="/admin/payments" />
        <StatCard
          label="New Inquiries"
          value={stats.newInquiries}
          href="/admin/inquiries"
          accent={stats.newInquiries > 0}
        />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card className="p-6">
          <h2 className="text-[16px] font-black">Quick actions</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/admin/properties/new" className="btn btn-gold">
              + Add Property
            </Link>
            <Link href="/admin/properties" className="btn btn-outline !border-[#dfe5ea] !text-ink">
              Manage Properties
            </Link>
            <Link href="/admin/applications" className="btn btn-outline !border-[#dfe5ea] !text-ink">
              Review Applications
            </Link>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-[16px] font-black">About this dashboard</h2>
          <p className="mt-2 text-sm text-muted">
            Manage listings, review rental applications, track maintenance requests and
            payments, and respond to inquiries — all from here. Full role-based accounts for
            owners and tenants arrive in Phase 3.
          </p>
        </Card>
      </div>
    </div>
  );
}
