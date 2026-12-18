import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { PageBanner } from "@/components/PageBanner";
import { RentalApplicationForm } from "@/components/forms/RentalApplicationForm";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Rental Application — ${siteConfig.shortName}`,
  description: "Apply online for a rental property with Faith Property Management International.",
};

export default function RentalApplicationPage() {
  return (
    <SiteShell>
      <PageBanner
        title="Rental Application"
        subtitle="Apply online in a few minutes. Complete the form below and our team will be in touch."
        crumbs={[{ label: "Rental Application" }]}
      />
      <section className="py-[60px]">
        <div className="container-brand max-w-[860px]">
          <RentalApplicationForm />
        </div>
      </section>
    </SiteShell>
  );
}
