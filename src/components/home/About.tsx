import Link from "next/link";
import Icon from "@/components/Icon";

const FEATURES = [
  {
    icon: "check",
    title: "Licensed Real Estate Broker",
    desc: "Professional brokerage experience since 2010.",
  },
  {
    icon: "home",
    title: "Property Management Certified",
    desc: "Property Management Certificate, October 2016.",
  },
  {
    icon: "star",
    title: "Foreclosure & Short Sale Resource",
    desc: "SFR designation, May 2021.",
  },
  {
    icon: "arrow",
    title: "Pricing Strategy Advisor",
    desc: "PSA designation, August 2021.",
  },
];

export function About() {
  return (
    <section id="about" className="pt-[25px]">
      <div className="grid grid-cols-1 bg-white lg:grid-cols-2">
        <div
          className="min-h-[300px] bg-cover bg-left-top lg:min-h-[440px]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85')",
          }}
        />

        <div className="flex flex-col justify-center bg-navy px-[7%] py-[45px] text-white lg:p-[60px]">
          <div className="eyebrow mb-3">About Faith Property Management International</div>
          <h2 className="mb-[15px] text-[38px] font-black leading-[1.1] tracking-[-1px]">
            Your Trusted Real Estate Partner
          </h2>
          <p className="max-w-[520px] text-[#b9c6cf]">
            Faith Property Management International is supported by a licensed real estate
            broker with brokerage experience since 2010, and specialised training in property
            management, pricing strategy, short sales, foreclosure resources and commercial
            real estate. Our referral-based model connects clients with suitable
            opportunities and professional support.
          </p>

          <div className="mt-[30px] grid grid-cols-1 gap-[22px] sm:grid-cols-2">
            {FEATURES.map((f) => (
              <div key={f.title} className="flex gap-3">
                <div className="grid h-[42px] w-[42px] flex-none place-items-center rounded-[12px] bg-gold/15 text-gold">
                  <Icon name={f.icon} className="h-5 w-5" />
                </div>
                <div>
                  <strong className="text-[13px]">{f.title}</strong>
                  <span className="mt-[3px] block text-[11px] text-[#a9b8c2]">{f.desc}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-[30px]">
            <Link href="/about" className="btn btn-gold">
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
