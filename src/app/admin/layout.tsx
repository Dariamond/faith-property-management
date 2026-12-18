import { headers } from "next/headers";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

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

  return (
    <div className="flex min-h-screen bg-mist text-ink">
      <AdminSidebar />
      <div className="flex-1 overflow-x-hidden">
        <main className="mx-auto w-full max-w-[1200px] px-5 py-8">{children}</main>
      </div>
    </div>
  );
}
