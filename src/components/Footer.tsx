import Link from "next/link";
import { Logo } from "./Logo";
import { siteConfig } from "@/config/site";
import { NewsletterForm } from "./NewsletterForm";
import { SERVICE_LINKS, PORTAL_LINKS } from "@/config/nav";

export function Footer() {
  return (
    <footer className="bg-navy-900 pb-5 pt-[60px] text-[#dce4e9]">
      <div className="container-brand">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div>
            <Logo />
            <p className="mt-[15px] text-xs text-[#91a2ae]">{siteConfig.tagline}</p>
            <div className="mt-4 flex gap-3 text-[#91a2ae]">
              <a href={siteConfig.socials.facebook} aria-label="Facebook" className="hover:text-gold">f</a>
              <a href={siteConfig.socials.instagram} aria-label="Instagram" className="hover:text-gold">ig</a>
              <a href={siteConfig.socials.twitter} aria-label="X" className="hover:text-gold">x</a>
              <a href={siteConfig.socials.linkedin} aria-label="LinkedIn" className="hover:text-gold">in</a>
              <a href={siteConfig.socials.youtube} aria-label="YouTube" className="hover:text-gold">yt</a>
            </div>
          </div>

          <div>
            <h4 className="mb-[15px] text-white">Services</h4>
            {SERVICE_LINKS.map((s) => (
              <FooterLink key={s.label} href={s.href}>
                {s.label}
              </FooterLink>
            ))}
            <FooterLink href="/#properties">Properties</FooterLink>
            <FooterLink href="/about">About Us</FooterLink>
          </div>

          <div>
            <h4 className="mb-[15px] text-white">Portals &amp; Tabs</h4>
            {PORTAL_LINKS.map((p) => (
              <FooterLink key={p.label} href={p.href}>
                {p.label}
              </FooterLink>
            ))}
          </div>

          <div>
            <h4 className="mb-[15px] text-white">Contact Us</h4>
            <p className="my-[7px] block text-xs text-[#91a2ae]">📞 {siteConfig.phoneDisplay}</p>
            <a
              href={`mailto:${siteConfig.supportEmail}`}
              className="my-[7px] block text-xs text-[#91a2ae] hover:text-gold"
            >
              {siteConfig.supportEmail}
            </a>
            <p className="my-[7px] block text-xs text-[#91a2ae]">{siteConfig.location}</p>
            <div className="mt-3">
              <p className="mb-2 text-xs text-[#91a2ae]">
                Get the latest property updates and market insights.
              </p>
              <NewsletterForm />
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/10 pt-[18px] text-[11px] text-[#70828e] md:flex-row">
          <span>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</span>
          <span>Privacy Policy &nbsp; | &nbsp; Terms &amp; Conditions</span>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="my-[7px] block text-xs text-[#91a2ae] hover:text-gold">
      {children}
    </Link>
  );
}
