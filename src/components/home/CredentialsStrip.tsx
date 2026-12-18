import Link from "next/link";
import { credentials } from "@/data/credentials";

export function CredentialsStrip() {
  return (
    <section id="credentials" className="bg-white py-[90px]">
      <div className="container-brand">
        <div className="mb-[30px]">
          <div className="eyebrow mb-3">Credentials</div>
          <h2 className="text-[38px] font-black leading-[1.1] tracking-[-1px] text-navy">
            Professional Credentials
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {credentials.map((c) => (
            <div
              key={c.title}
              className="rounded-brand border-l-4 border-gold bg-mist p-4"
            >
              <div className="text-xs font-bold uppercase tracking-wide text-gold-dark">
                {c.date}
              </div>
              <div className="mt-1 text-sm font-black text-navy">{c.title}</div>
            </div>
          ))}
        </div>
        <Link href="/about" className="btn btn-gold mt-8 inline-block">
          Learn More About Us
        </Link>
      </div>
    </section>
  );
}
