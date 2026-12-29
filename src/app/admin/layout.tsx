import { headers } from "next/headers";
import { AdminSidebar, AdminMobileHeader } from "@/components/admin/AdminSidebar";
import { refreshAdminSession } from "@/app/admin/login/actions";

export const metadata = {
  title: "Admin — Faith Property Management",
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const hdrs = await headers();
  const pathname = hdrs.get("x-pathname") ?? "";
  const isLoginRoute = pathname.includes("/admin/login");

  // The login page has its own full-screen layout (auth handled by middleware).
  if (isLoginRoute) {
    return <>{children}</>;
  }

  // Reset the idle clock on every admin page navigation.
  await refreshAdminSession();

  return (
    <div className="flex min-h-screen bg-mist text-ink">
      {/* Desktop sidebar */}
      <AdminSidebar />
      <div className="flex flex-1 flex-col overflow-x-hidden">
        {/* Mobile top bar + drawer */}
        <AdminMobileHeader />
        <main className="mx-auto w-full max-w-[1200px] px-4 py-6 md:px-5 md:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
