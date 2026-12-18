import { auth } from "../../../auth";
import { redirect } from "next/navigation";
import { prisma, isDbConfigured } from "@/lib/prisma";
import { formatCurrency } from "@/lib/format";
import { SiteShell } from "@/components/SiteShell";
import { PageBanner } from "@/components/PageBanner";
import Link from "next/link";
import { submitTenantMaintenance } from "./actions";

export const metadata = { title: "Tenant's Portal" };

export default async function TenantPortalPage() {
  const session = await auth();
  if (!session?.user || (session.user.role !== "TENANT" && session.user.role !== "ADMIN")) {
    redirect("/login");
  }

  const tenantId = session.user.id;
  const leases = isDbConfigured
    ? await prisma.lease.findMany({
        where: { tenantId },
        include: { property: true },
        orderBy: { createdAt: "desc" },
      })
    : [];
  const payments = isDbConfigured
    ? await prisma.payment.findMany({
        where: { userId: tenantId },
        orderBy: { createdAt: "desc" },
        take: 20,
      })
    : [];
  const propertyIds = leases.map((l) => l.propertyId);
  const maintenance = isDbConfigured && propertyIds.length
    ? await prisma.maintenanceRequest.findMany({
        where: { propertyId: { in: propertyIds } },
        include: { property: true },
        orderBy: { createdAt: "desc" },
        take: 20,
      }).catch(() => [])
    : [];

  const activeLease = leases.find((l) => l.active) ?? leases[0];

  return (
    <SiteShell>
      <PageBanner
        title="Tenant's Portal"
        subtitle={`Welcome, ${session.user.name ?? session.user.email}.`}
        crumbs={[{ label: "Tenant's Portal" }]}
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

          <Card title="My lease">
            {!activeLease ? (
              <p className="text-sm text-muted">No lease on file.</p>
            ) : (
              <div className="text-sm">
                <div className="font-semibold">{activeLease.property.title}</div>
                <div className="text-muted">{activeLease.property.location}</div>
                <div className="mt-2">
                  {formatCurrency(Number(activeLease.rentAmount), activeLease.property.currency)}/{activeLease.rentPeriod} ·{" "}
                  {activeLease.startDate.toLocaleDateString()} –{" "}
                  {activeLease.endDate ? activeLease.endDate.toLocaleDateString() : "ongoing"}
                </div>
              </div>
            )}
          </Card>

          <Card title="Payment history">
            {payments.length === 0 ? (
              <p className="text-sm text-muted">No payments recorded.</p>
            ) : (
              <ul className="divide-y divide-[#edf0f2]">
                {payments.map((p) => (
                  <li key={p.id} className="py-3 flex justify-between">
                    <div>
                      <div className="font-semibold">{p.type}</div>
                      <div className="text-[13px] text-muted">{p.status} · {p.createdAt.toLocaleDateString()}</div>
                    </div>
                    <div className="font-semibold">{formatCurrency(Number(p.amount), p.currency)}</div>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-3">
              <Link href="/payments" className="text-sm font-bold text-gold-dark">
                Make a payment →
              </Link>
            </div>
          </Card>

          <Card title="Submit a maintenance request">
            <form action={submitTenantMaintenance} className="space-y-3">
              <input type="hidden" name="unit" value={activeLease?.property.slug ?? ""} />
              <input name="name" defaultValue={session.user.name ?? ""} required placeholder="Full name" className="w-full rounded-[10px] border border-[#e2e7eb] px-3 py-2 text-sm" />
              <input name="email" type="email" defaultValue={session.user.email ?? ""} required placeholder="Email" className="w-full rounded-[10px] border border-[#e2e7eb] px-3 py-2 text-sm" />
              <input name="phone" required placeholder="Phone" className="w-full rounded-[10px] border border-[#e2e7eb] px-3 py-2 text-sm" />
              <select name="category" className="w-full rounded-[10px] border border-[#e2e7eb] px-3 py-2 text-sm">
                <option>Plumbing</option>
                <option>Electrical</option>
                <option>Appliances</option>
                <option>Heating / Cooling</option>
                <option>Structural</option>
                <option>Pest Control</option>
                <option>Other</option>
              </select>
              <select name="priority" className="w-full rounded-[10px] border border-[#e2e7eb] px-3 py-2 text-sm">
                <option>Normal</option>
                <option>Low</option>
                <option>High</option>
                <option>Emergency</option>
              </select>
              <textarea name="description" required placeholder="Describe the issue" className="w-full rounded-[10px] border border-[#e2e7eb] px-3 py-2 text-sm" rows={3} />
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" name="permission" /> I grant entry permission
              </label>
              <button type="submit" className="btn btn-gold w-full">Submit request</button>
            </form>
          </Card>
        </div>
      </section>
    </SiteShell>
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
