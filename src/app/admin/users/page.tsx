import { prisma, isDbConfigured } from "@/lib/prisma";
import { AdminPageHeader, Card, DbNotice, EmptyState } from "@/components/admin/ui";
import { changeUserRole, resetPassword, deleteUser, toggleActive } from "./actions";
import Link from "next/link";

export default async function AdminUsersPage() {
  const users = isDbConfigured
    ? await prisma.user.findMany({ orderBy: { createdAt: "desc" } })
    : [];

  return (
    <div>
      <AdminPageHeader
        title="Users"
        subtitle="Create and manage owner and tenant accounts."
      />
      {!isDbConfigured && <DbNotice />}

      <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-mist text-[12px] uppercase tracking-wide text-muted">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {isDbConfigured && users.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-6 text-center text-muted">
                      No users yet.
                    </td>
                  </tr>
                )}
                {users.map((u) => (
                  <tr key={u.id} className="border-t border-[#edf0f2]">
                    <td className="px-4 py-3 font-semibold">{u.name ?? "—"}</td>
                    <td className="px-4 py-3 text-muted">{u.email}</td>
                    <td className="px-4 py-3">
                      <form action={changeUserRole.bind(null, u.id)} className="flex gap-2">
                        <select name="role" defaultValue={u.role} className="rounded-[8px] border border-[#dfe5ea] px-2 py-1 text-[12px]">
                          <option value="TENANT">Tenant</option>
                          <option value="OWNER">Owner</option>
                          <option value="ADMIN">Admin</option>
                          <option value="APPLICANT">Applicant</option>
                        </select>
                        <button type="submit" className="rounded-[8px] border border-[#dfe5ea] px-2 py-1 text-[12px] font-bold hover:bg-mist">
                          Save
                        </button>
                      </form>
                    </td>
                    <td className="px-4 py-3">
                      <form action={toggleActive.bind(null, u.id)}>
                        <input type="hidden" name="active" value={u.active ? "false" : "true"} />
                        <button type="submit" className={`rounded-[8px] px-2 py-1 text-[12px] font-bold ${u.active ? "border border-[#f1c7cf] text-[#b02a3d] hover:bg-[#fdeef0]" : "border border-[#cdebd6] text-[#1f7a3d] hover:bg-[#eaf7ee]"}`}>
                          {u.active ? "Deactivate" : "Activate"}
                        </button>
                      </form>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <form action={resetPassword.bind(null, u.id)} className="flex gap-1">
                          <input name="password" type="password" required placeholder="New pwd" className="w-24 rounded-[8px] border border-[#dfe5ea] px-2 py-1 text-[12px]" />
                          <button type="submit" className="rounded-[8px] border border-[#dfe5ea] px-2 py-1 text-[12px] font-bold hover:bg-mist">
                            Reset
                          </button>
                        </form>
                        <form action={deleteUser.bind(null, u.id)}>
                          <button type="submit" className="rounded-[8px] border border-[#f1c7cf] px-2 py-1 text-[12px] font-bold text-[#b02a3d] hover:bg-[#fdeef0]">
                            Delete
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

      <div className="mt-6">
        <Link href="/admin" className="text-sm font-bold text-gold-dark">
          ← Back to dashboard
        </Link>
      </div>
    </div>
  );
}
