export interface Credential {
  title: string;
  date: string;
  note?: string;
}

export const credentials: Credential[] = [
  { title: "Licensed Real Estate Broker", date: "2010–Present" },
  { title: "Property Management Certificate", date: "October 2016" },
  {
    title: "SFR Designation",
    date: "May 2021",
    note: "Short Sale and Foreclosure Resource",
  },
  {
    title: "PSA Designation",
    date: "August 2021",
    note: "Pricing Strategy Advisor",
  },
  { title: "Managing Broker License Course", date: "November 2024" },
  { title: "Accredited Commercial Practitioner Certification", date: "September 2025" },
];

export const focusAreas = [
  "Real estate brokerage",
  "Property management",
  "Real estate pricing strategy",
  "Short sale and foreclosure-related resources",
  "Commercial real estate practice",
  "Referral-based real estate business development",
];
