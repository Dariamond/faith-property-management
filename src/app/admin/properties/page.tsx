import Link from "next/link";
import { prisma, isDbConfigured } from "@/lib/prisma";
import { formatCurrency } from "@/lib/format";
import Icon from "@/components/Icon";
import { AdminPageHeader, Card, EmptyState, DbNotice, Badge } from "@/components/admin/ui";
import { DeletePropertyButton } from "@/components/admin/DeletePropertyButton";

const STATUS_TONE: Record<string, "green" | "amber" | "red" | "blue" | "gray"> = {
  AVAILABLE: "green",
  UNDER_OFFER: "amber",
  DRAFT: "gray",
  SOLD: "blue",
  RENTED: "blue",
};

export default async function AdminPropertiesPage() {
  const rows = isDbConfigured
    ? await prisma.property.findMany({ orderBy: { createdAt: "desc" } })
    : [];

  return (
    <div>
      <AdminPageHeader
        title="Properties"
        subtitle="Create, edit and manage your listings."
        action={
          <Link href="/admin/properties/new" className="btn btn-gold">
            + Add Property
          </Link>
        }
      />

      {!isDbConfigured && <DbNotice />}

      {isDbConfigured && rows.length === 0 ? (
        <EmptyState>
          No properties yet. Click <b>Add Property</b> to create your first listing, or run{" "}
          <code>npm run db:seed</code> to load sample data.
        </EmptyState>
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-mist text-[12px] uppercase tracking-wide text-muted">
                <tr>
                  <th className="px-4 py-3">Title</th>
                  <th className="px-4 py-3">Location</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Listing</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Featured</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((p) => (
                  <tr key={p.id} className="border-t border-[#edf0f2]">
                    <td className="px-4 py-3 font-semibold">{p.title}</td>
                    <td className="px-4 py-3 text-muted">{p.location}</td>
                    <td className="px-4 py-3">
                      {formatCurrency(Number(p.priceAmount), p.currency)}
                      {p.pricePeriod ? `/${p.pricePeriod}` : ""}
                    </td>
                    <td className="px-4 py-3 text-muted">{p.listing.replace(/_/g, " ")}</td>
                    <td className="px-4 py-3">
                      <Badge tone={STATUS_TONE[p.status] ?? "gray"}>
                        {p.status.replace(/_/g, " ")}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">{p.featured ? <Icon name="star" className="inline h-4 w-4 text-gold" /> : "—"}</td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/admin/properties/${p.id}/edit`}
                          className="rounded-[8px] border border-[#dfe5ea] px-3 py-1 text-[12px] font-bold hover:bg-mist"
                        >
                          Edit
                        </Link>
                        <DeletePropertyButton id={p.id} title={p.title} />
                      </div>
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
