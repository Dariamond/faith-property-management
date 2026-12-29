import { AdminPageHeader, Card } from "@/components/admin/ui";
import { ChangePasswordForm } from "./ChangePasswordForm";

export const metadata = {
  title: "Settings — Faith Property Management Admin",
};

export default function AdminSettingsPage() {
  return (
    <div>
      <AdminPageHeader
        title="Settings"
        subtitle="Manage your admin account."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h2 className="mb-1 text-[16px] font-black">Change Password</h2>
          <p className="mb-5 text-sm text-muted">
            Enter your current password to set a new one. Changes take effect immediately.
          </p>
          <ChangePasswordForm />
        </Card>

        <Card className="p-6">
          <h2 className="mb-1 text-[16px] font-black">Session</h2>
          <p className="text-sm text-muted">
            Your admin session expires after <strong>2 hours of inactivity</strong> and is
            always cleared when you close the browser. Use the Sign Out button in the
            sidebar to end your session immediately.
          </p>
        </Card>
      </div>
    </div>
  );
}
