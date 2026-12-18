export interface NavChild {
  label: string;
  href: string;
  desc?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

export const SERVICE_LINKS: NavChild[] = [
  {
    label: "Foreclosure",
    href: "/services/foreclosure",
    desc: "Buy foreclosure properties with expert guidance.",
  },
  {
    label: "Rent-to-Own",
    href: "/services/rent-to-own",
    desc: "Turn rent payments into ownership.",
  },
  {
    label: "Property Management",
    href: "/services/property-management",
    desc: "Full-service management for property owners.",
  },
  {
    label: "Social Services",
    href: "/services/social-services",
    desc: "School supplies and essential goods for communities in need.",
  },
];

export const PORTAL_LINKS: NavChild[] = [
  {
    label: "Tenant's Portal",
    href: "/tenant-portal",
    desc: "Pay rent, requests and documents.",
  },
  {
    label: "Owner's Portal",
    href: "/owner-portal",
    desc: "Properties, income and reports.",
  },
  {
    label: "Rental Application",
    href: "/rental-application",
    desc: "Apply for a property online.",
  },
  {
    label: "Online Payment",
    href: "/payments",
    desc: "Pay rent and fees securely.",
  },
  {
    label: "Maintenance Request",
    href: "/maintenance-request",
    desc: "Report an issue to be fixed.",
  },
];

export const MAIN_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Properties", href: "/properties" },
  { label: "Services", href: "/#services", children: SERVICE_LINKS },
  { label: "Portals", href: "/tenant-portal", children: PORTAL_LINKS },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/#contact" },
];
