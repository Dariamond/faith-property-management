import { prisma, isDbConfigured } from "@/lib/prisma";
import { AdminPageHeader, Card, EmptyState, DbNotice } from "@/components/admin/ui";
import { InquiryStatusControl } from "@/components/admin/StatusControls";

export default async function AdminInquiriesPage() {
  const rows = isDbConfigured
    ? await prisma.inquiry.findMany({ orderBy: { createdAt: "desc" } })
    : [];

  return (
    <div>
      <AdminPageHeader title="Inquiries" subtitle="Messages from the website contact form." />
      {!isDbConfigured && <DbNotice />}

      {isDbConfigured && rows.length === 0 ? (
        <EmptyState>No inquiries yet. Contact messages appear here.</EmptyState>
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-mist text-[12px] uppercase tracking-wide text-muted">
                <tr>
                  <th className="px-4 py-3">From</th>
                  <th className="px-4 py-3">Message</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((i) => (
                  <tr key={i.id} className="border-t border-[#edf0f2] align-top">
                    <td className="px-4 py-3 font-semibold">
                      {i.name}
                      <br />
                      <span className="text-[12px] font-normal text-muted">{i.email}</span>
                      {i.phone && (
                        <>
                          <br />
                          <span className="text-[12px] font-normal text-muted">{i.phone}</span>
                        </>
                      )}
                    </td>
                    <td className="px-4 py-3 max-w-[360px] text-muted">
                      {i.subject && <div className="font-semibold text-ink">{i.subject}</div>}
                      {i.message}
                    </td>
                    <td className="px-4 py-3 text-muted">{i.createdAt.toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <InquiryStatusControl id={i.id} value={i.status} />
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
