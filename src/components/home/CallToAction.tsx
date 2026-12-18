import { whatsappLink, siteConfig } from "@/config/site";

export function CallToAction() {
  return (
    <section id="contact" className="py-[20px]">
      <div
        className="mx-auto flex w-[92%] max-w-container flex-col items-start justify-between gap-5 rounded-[18px] p-[34px] text-white md:flex-row md:items-center md:px-[42px]"
        style={{
          backgroundImage:
            "linear-gradient(90deg,rgba(5,25,40,.94),rgba(5,25,40,.7)), url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=85')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div>
          <h3 className="text-[25px] font-black">Ready to Find Your Dream Property?</h3>
          <p className="mt-1 text-[13px] text-[#c5d0d7]">
            Let&apos;s turn your real estate goals into reality. Get in touch with our team today!
          </p>
        </div>
        <a
          href={whatsappLink(`Hello ${siteConfig.name}, I'd like to speak with an agent.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-gold whitespace-nowrap"
        >
          Contact Us →
        </a>
      </div>
    </section>
  );
}
