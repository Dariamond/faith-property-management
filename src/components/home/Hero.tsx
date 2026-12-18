import { SearchBox } from "./SearchBox";
import Icon from "@/components/Icon";

const BADGES = [
  { icon: "shield", label: "Licensed Real Estate Broker" },
  { icon: "home", label: "Property Management Certified" },
  { icon: "doc", label: "Foreclosure & Short Sale Resources" },
  { icon: "building", label: "Commercial Real Estate Practice" },
];

export function Hero() {
  return (
    <section id="home" className="relative isolate text-white">
      {/* Background image + gradient overlay (clipped on its own so the search box can overhang) */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div
          className="h-full w-full bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(90deg,rgba(3,15,25,.92) 0%,rgba(3,15,25,.70) 44%,rgba(3,15,25,.15) 100%), url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85')",
          }}
        />
      </div>

      <div className="container-brand pb-[70px] pt-[65px]">
        <div className="max-w-[620px]">
          <div className="eyebrow mb-4">Your Dream Home Is Closer Than You Think</div>
          <h1 className="mb-[22px] text-[clamp(42px,6vw,72px)] font-black leading-[1.02] tracking-[-2.5px]">
            Find Your Perfect <span className="text-gold">Property</span> Today
          </h1>
          <p className="max-w-[580px] text-base text-[#e0e8ed]">
            We connect clients with real estate opportunities and professional support,
            backed by licensed brokerage experience and a referral-based approach built on
            trusted introductions.
          </p>

          <div className="mt-[26px] flex flex-wrap gap-[10px]">
            {BADGES.map((b) => (
              <div
                key={b.label}
                className="rounded-[11px] border border-white/20 bg-white/10 px-[13px] py-[10px] text-[11px] text-[#e9eff3] backdrop-blur-sm"
              >
                <Icon name={b.icon} className="inline h-3.5 w-3.5 mr-1 align-[-2px]" /> {b.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* In normal flow; the negative bottom margin makes it overhang into the next section */}
      <div className="relative z-10 mx-auto -mb-[42px] w-[92%] max-w-[1000px]">
        <SearchBox />
      </div>
    </section>
  );
}
