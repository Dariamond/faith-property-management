import { prisma, isDbConfigured } from "@/lib/prisma";
import { formatCurrency } from "@/lib/format";
import { AdminPageHeader, Card, EmptyState, DbNotice } from "@/components/admin/ui";
import { PaymentStatusControl } from "@/components/admin/StatusControls";

export default async function AdminPaymentsPage() {
  const rows = isDbConfigured
    ? await prisma.payment.findMany({ orderBy: { createdAt: "desc" } })
    : [];

  return (
    <div>
      <AdminPageHeader
        title="Payments"
        subtitle="Payment records from online Paystack checkout."
      />
      {!isDbConfigured && <DbNotice />}

      {isDbConfigured && rows.length === 0 ? (
        <EmptyState>
          No payments recorded yet. Once online payments are enabled with the Paystack
          keys, completed checkout payments will appear here automatically.
        </EmptyState>
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-mist text-[12px] uppercase tracking-wide text-muted">
                <tr>
                  <th className="px-4 py-3">Payer</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Reference</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((p) => (
                  <tr key={p.id} className="border-t border-[#edf0f2]">
                    <td className="px-4 py-3 font-semibold">
                      {p.payerName}
                      <br />
                      <span className="text-[12px] font-normal text-muted">{p.payerEmail}</span>
                    </td>
                    <td className="px-4 py-3 text-muted">{p.type.replace(/_/g, " ")}</td>
                    <td className="px-4 py-3">{formatCurrency(Number(p.amount), p.currency)}</td>
                    <td className="px-4 py-3 text-muted">{p.reference ?? "—"}</td>
                    <td className="px-4 py-3 text-muted">{p.createdAt.toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <PaymentStatusControl id={p.id} value={p.status} />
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
