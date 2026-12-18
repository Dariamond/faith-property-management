import { prisma, isDbConfigured } from "@/lib/prisma";
import { AdminPageHeader, Card, EmptyState, DbNotice, Badge } from "@/components/admin/ui";
import { MaintenanceStatusControl } from "@/components/admin/StatusControls";

const PRIORITY_TONE: Record<string, "green" | "amber" | "red" | "blue" | "gray"> = {
  LOW: "gray",
  NORMAL: "blue",
  HIGH: "amber",
  EMERGENCY: "red",
};

export default async function AdminMaintenancePage() {
  const rows = isDbConfigured
    ? await prisma.maintenanceRequest.findMany({ orderBy: [{ createdAt: "desc" }] })
    : [];

  return (
    <div>
      <AdminPageHeader title="Maintenance Requests" subtitle="Track and resolve reported issues." />
      {!isDbConfigured && <DbNotice />}

      {isDbConfigured && rows.length === 0 ? (
        <EmptyState>No maintenance requests yet. Tenant submissions appear here.</EmptyState>
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-left text-sm">
              <thead className="bg-mist text-[12px] uppercase tracking-wide text-muted">
                <tr>
                  <th className="px-4 py-3">Tenant</th>
                  <th className="px-4 py-3">Unit</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Priority</th>
                  <th className="px-4 py-3">Issue</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((m) => (
                  <tr key={m.id} className="border-t border-[#edf0f2] align-top">
                    <td className="px-4 py-3 font-semibold">
                      {m.name}
                      <br />
                      <span className="text-[12px] font-normal text-muted">{m.phone}</span>
                    </td>
                    <td className="px-4 py-3 text-muted">{m.unit}</td>
                    <td className="px-4 py-3 text-muted">{m.category.replace(/_/g, " ")}</td>
                    <td className="px-4 py-3">
                      <Badge tone={PRIORITY_TONE[m.priority] ?? "gray"}>{m.priority}</Badge>
                    </td>
                    <td className="px-4 py-3 max-w-[260px] text-muted">{m.description}</td>
                    <td className="px-4 py-3">
                      <MaintenanceStatusControl id={m.id} value={m.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
