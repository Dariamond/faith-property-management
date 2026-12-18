import { auth } from "../../../auth";
import { redirect } from "next/navigation";
import { prisma, isDbConfigured } from "@/lib/prisma";
import { formatCurrency } from "@/lib/format";
import { SiteShell } from "@/components/SiteShell";
import { PageBanner } from "@/components/PageBanner";
import Link from "next/link";

export const metadata = { title: "Owner's Portal" };

export default async function OwnerPortalPage() {
  const session = await auth();
  if (!session?.user || (session.user.role !== "OWNER" && session.user.role !== "ADMIN")) {
    redirect("/login");
  }

  const ownerId = session.user.id;
  const properties = isDbConfigured
    ? await prisma.property.findMany({ where: { ownerId }, orderBy: { createdAt: "desc" } })
    : [];
  const leases = isDbConfigured
    ? await prisma.lease.findMany({
        where: { property: { ownerId } },
        include: { tenant: true, property: true },
        orderBy: { createdAt: "desc" },
      })
    : [];
  const maintenance = isDbConfigured
    ? await prisma.maintenanceRequest.findMany({
        where: { property: { ownerId } },
        include: { property: true },
        orderBy: { createdAt: "desc" },
        take: 20,
      })
    : [];
  const payments = isDbConfigured
    ? await prisma.payment.findMany({
        where: { property: { ownerId } },
        orderBy: { createdAt: "desc" },
        take: 20,
      })
    : [];

  const totalIncome = payments
    .filter((p) => p.status === "PAID")
    .reduce((sum, p) => sum + Number(p.amount), 0);
  const incomeCurrency = payments.find((p) => p.status === "PAID")?.currency ?? "USD";

  return (
    <SiteShell>
      <PageBanner
        title="Owner's Portal"
        subtitle={`Welcome, ${session.user.name ?? session.user.email}.`}
        crumbs={[{ label: "Owner's Portal" }]}
      />
      <section className="py-[40px]">
        <div className="container-brand space-y-8">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted">
              Signed in as {session.user.email} ({session.user.role})
            </p>
            <Link href="/api/auth/signout" className="text-sm font-bold text-gold-dark">
              Sign out
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <Stat label="Properties" value={properties.length} />
            <Stat label="Active leases" value={leases.filter((l) => l.active).length} />
            <Stat label="Open maintenance" value={maintenance.filter((m) => m.status === "OPEN" || m.status === "IN_PROGRESS").length} />
            <Stat label="Income (paid)" value={formatCurrency(totalIncome, incomeCurrency)} />
          </div>

          <Card title="My properties">
            {properties.length === 0 ? (
              <p className="text-sm text-muted">No properties assigned to you yet.</p>
            ) : (
              <ul className="divide-y divide-[#edf0f2]">
                {properties.map((p) => (
                  <li key={p.id} className="py-3">
                    <div className="font-semibold">{p.title}</div>
                    <div className="text-[13px] text-muted">
                      {p.location} · {p.status} · {formatCurrency(Number(p.priceAmount), p.currency)}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card title="Tenants & leases">
            {leases.length === 0 ? (
              <p className="text-sm text-muted">No leases yet.</p>
            ) : (
              <ul className="divide-y divide-[#edf0f2]">
                {leases.map((l) => (
                  <li key={l.id} className="py-3">
                    <div className="font-semibold">{l.tenant.name ?? l.tenant.email}</div>
                    <div className="text-[13px] text-muted">
                      {l.property.title} · {l.active ? "Active" : "Inactive"} · {formatCurrency(Number(l.rentAmount), l.property.currency)}/{l.rentPeriod}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card title="Recent maintenance">
            {maintenance.length === 0 ? (
              <p className="text-sm text-muted">No maintenance requests.</p>
            ) : (
              <ul className="divide-y divide-[#edf0f2]">
                {maintenance.map((m) => (
                  <li key={m.id} className="py-3">
                    <div className="font-semibold">{m.description}</div>
                    <div className="text-[13px] text-muted">
                      {m.property?.title ?? "—"} · {m.status} · {m.priority}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card title="Recent payments">
            {payments.length === 0 ? (
              <p className="text-sm text-muted">No payments yet.</p>
            ) : (
              <ul className="divide-y divide-[#edf0f2]">
                {payments.map((p) => (
                  <li key={p.id} className="py-3 flex justify-between">
                    <div>
                      <div className="font-semibold">{p.payerName}</div>
                      <div className="text-[13px] text-muted">{p.type} · {p.status}</div>
                    </div>
                    <div className="font-semibold">{formatCurrency(Number(p.amount), p.currency)}</div>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      </section>
    </SiteShell>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-brand border border-[#edf0f2] bg-white p-5 shadow-card">
      <div className="text-[12px] font-bold uppercase tracking-wide text-muted">{label}</div>
      <div className="mt-1 text-[22px] font-black">{value}</div>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-brand border border-[#edf0f2] bg-white p-6 shadow-card">
      <h2 className="mb-3 text-[16px] font-black">{title}</h2>
      {children}
    </div>
  );
}
