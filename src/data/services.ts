export interface ServiceStep {
  title: string;
  desc: string;
}

export interface ServiceContent {
  slug: string;
  name: string;
  tagline: string;
  intro: string;
  image: string;
  steps: ServiceStep[];
  benefits: string[];
  cta: string;
}

export const services: Record<string, ServiceContent> = {
  foreclosure: {
    slug: "foreclosure",
    name: "Foreclosure",
    tagline: "Secure great-value properties through a guided foreclosure process.",
    intro:
      "Foreclosure properties can offer exceptional value, but the process has legal, financial and timing complexities. Faith Property Management International draws on the Short Sale and Foreclosure Resource (SFR) designation, earned in May 2021, to connect you with foreclosure-related resources and professional support.",
    image:
      "https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=1200&q=80",
    steps: [
      {
        title: "1. Discovery & Eligibility",
        desc: "We assess your goals and budget, then surface foreclosure opportunities that match.",
      },
      {
        title: "2. Due Diligence",
        desc: "We point you to the resources and professionals you need to review each property before you commit.",
      },
      {
        title: "3. Offer & Negotiation",
        desc: "We help you structure your offer with professional guidance.",
      },
      {
        title: "4. Closing & Handover",
        desc: "We coordinate paperwork and funds through to a clean, documented handover.",
      },
    ],
    benefits: [
      "Below-market purchase opportunities",
      "Guidance informed by the SFR designation (May 2021)",
      "Transparent, documented process",
      "Licensed broker experience since 2010",
    ],
    cta: "I'm interested in foreclosure properties. Please share current opportunities.",
  },
  "rent-to-own": {
    slug: "rent-to-own",
    name: "Rent-to-Own",
    tagline: "Turn your monthly rent into a path to full ownership.",
    intro:
      "Rent-to-Own lets you move into a home now and work toward owning it over time. A portion of your payments goes toward the eventual purchase, making ownership achievable even if you're not ready for a full purchase today. We structure clear, fair agreements that protect both tenant and owner.",
    image:
      "https://images.unsplash.com/photo-1560184897-ae75f418493e?auto=format&fit=crop&w=1200&q=80",
    steps: [
      {
        title: "1. Choose Your Home",
        desc: "Pick from eligible rent-to-own properties that fit your needs and budget.",
      },
      {
        title: "2. Agree the Terms",
        desc: "We set the purchase price, timeline and how much of your rent builds equity.",
      },
      {
        title: "3. Move In & Pay",
        desc: "Live in the home while your scheduled payments steadily build toward ownership.",
      },
      {
        title: "4. Complete the Purchase",
        desc: "At the end of the term, finalise the purchase with your accumulated equity.",
      },
    ],
    benefits: [
      "Move in before you can buy outright",
      "Part of your rent builds equity",
      "Lock in the purchase price early",
      "Clear, written agreements",
    ],
    cta: "I'm interested in your Rent-to-Own program. Please share available homes.",
  },
  "property-management": {
    slug: "property-management",
    name: "Property Management",
    tagline: "Hands-off, professional management for property owners.",
    intro:
      "Owning rental property shouldn't be a second job. Faith Property Management International supports owners with tenants, rent collection, maintenance, inspections and reporting, drawing on a Property Management Certificate earned in October 2016. You stay informed through the Owner's Portal.",
    image:
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1200&q=80",
    steps: [
      {
        title: "1. Property Onboarding",
        desc: "We assess your property, set the right rent, and prepare it for the market.",
      },
      {
        title: "2. Tenant Placement",
        desc: "We market your property and help place suitable tenants.",
      },
      {
        title: "3. Day-to-Day Management",
        desc: "Rent collection, maintenance requests and inspections — all handled for you.",
      },
      {
        title: "4. Reporting & Payouts",
        desc: "Transparent statements and timely payouts, visible in your Owner's Portal.",
      },
    ],
    benefits: [
      "Rent collection and tracking",
      "Property Management Certificate (October 2016)",
      "Maintenance request coordination",
      "Clear monthly reporting and payouts",
    ],
    cta: "I'd like Faith Property Management to manage my property. Please get in touch.",
  },
};

export const serviceSlugs = Object.keys(services);
