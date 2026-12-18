import { SiteShell } from "@/components/SiteShell";
import { Hero } from "@/components/home/Hero";
import { FeaturedProperties } from "@/components/home/FeaturedProperties";
import { About } from "@/components/home/About";
import { Services } from "@/components/home/Services";
import { CredentialsStrip } from "@/components/home/CredentialsStrip";
import { CallToAction } from "@/components/home/CallToAction";

export default function HomePage() {
  return (
    <SiteShell>
      <Hero />
      <FeaturedProperties />
      <About />
      <Services />
      <CredentialsStrip />
      <CallToAction />
    </SiteShell>
  );
}
