import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { PageBanner } from "@/components/PageBanner";
import { MaintenanceRequestForm } from "@/components/forms/MaintenanceRequestForm";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Maintenance Request — ${siteConfig.shortName}`,
  description: "Report a maintenance issue to Faith Property Management International.",
};

export default function MaintenanceRequestPage() {
  return (
    <SiteShell>
      <PageBanner
        title="Maintenance Request"
        subtitle="Something needs fixing? Submit a request and our team will take care of it."
        crumbs={[{ label: "Maintenance Request" }]}
      />
      <section className="py-[60px]">
        <div className="container-brand max-w-[860px]">
          <MaintenanceRequestForm />
        </div>
      </section>
    </SiteShell>
  );
}
