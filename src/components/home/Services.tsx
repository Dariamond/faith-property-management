import Link from "next/link";
import Icon from "@/components/Icon";

const SERVICES = [
  {
    icon: "building",
    title: "Foreclosure",
    href: "/services/foreclosure",
    desc: "Access foreclosure opportunities with expert guidance through every step of the acquisition process.",
  },
  {
    icon: "key",
    title: "Rent-to-Own",
    href: "/services/rent-to-own",
    desc: "Flexible rent-to-own plans that turn your monthly payments into a path toward full ownership.",
  },
  {
    icon: "building",
    title: "Property Management",
    href: "/services/property-management",
    desc: "Full-service management for owners — tenants, rent collection, maintenance and reporting handled for you.",
  },
  {
    icon: "handshake",
    title: "Social Services",
    href: "/services/social-services",
    desc: "Providing school supplies and non-perishable goods to communities in Africa, India and the Caribbean.",
  },
];

export function Services() {
  return (
    <section id="services" className="bg-mist py-[90px]">
      <div className="container-brand">
        <div className="mb-[30px] text-center">
          <div className="kicker">Services Provided</div>
          <h2 className="mt-[7px] text-[34px] font-black leading-[1.1] tracking-[-1px]">
            What We Do For You
          </h2>
          <p className="mx-auto max-w-[560px] text-sm text-muted">
            From acquisition to management, Faith Property Management International supports
            owners, tenants and investors across the full property lifecycle.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <Link
              key={s.title}
              href={s.href}
              className="group rounded-brand border border-[#edf0f2] bg-white p-7 shadow-card transition hover:-translate-y-1 hover:shadow-brand"
            >
              <div className="grid h-[54px] w-[54px] place-items-center rounded-[14px] bg-gold/15 text-gold">
                <Icon name={s.icon} className="h-7 w-7" />
              </div>
              <h3 className="mt-5 text-[19px] font-black">{s.title}</h3>
              <p className="mt-2 text-sm text-muted">{s.desc}</p>
              <span className="mt-4 inline-block text-[13px] font-black text-gold-dark group-hover:underline">
                Learn More →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
