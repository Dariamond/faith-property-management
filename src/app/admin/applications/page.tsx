import { prisma, isDbConfigured } from "@/lib/prisma";
import { formatCurrency } from "@/lib/format";
import { AdminPageHeader, Card, EmptyState, DbNotice } from "@/components/admin/ui";
import { ApplicationStatusControl } from "@/components/admin/StatusControls";

export default async function AdminApplicationsPage() {
  const rows = isDbConfigured
    ? await prisma.rentalApplication.findMany({ orderBy: { createdAt: "desc" } })
    : [];

  return (
    <div>
      <AdminPageHeader title="Rental Applications" subtitle="Review and action applicant submissions." />
      {!isDbConfigured && <DbNotice />}

      {isDbConfigured && rows.length === 0 ? (
        <EmptyState>No applications yet. Submissions from the website appear here.</EmptyState>
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead className="bg-mist text-[12px] uppercase tracking-wide text-muted">
                <tr>
                  <th className="px-4 py-3">Applicant</th>
                  <th className="px-4 py-3">Contact</th>
                  <th className="px-4 py-3">Property</th>
                  <th className="px-4 py-3">Income ($)</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((a) => (
                  <tr key={a.id} className="border-t border-[#edf0f2] align-top">
                    <td className="px-4 py-3 font-semibold">{a.firstName} {a.lastName}</td>
                    <td className="px-4 py-3 text-muted">
                      {a.email}
                      <br />
                      {a.phone}
                    </td>
                    <td className="px-4 py-3 text-muted">{a.propertyOfInterest ?? "—"}</td>
                    <td className="px-4 py-3">
                      {a.monthlyIncome ? formatCurrency(Number(a.monthlyIncome)) : "—"}
                    </td>
                    <td className="px-4 py-3 text-muted">{a.createdAt.toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <ApplicationStatusControl id={a.id} value={a.status} />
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
