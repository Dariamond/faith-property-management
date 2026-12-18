/**
 * Central site configuration.
 *
 * Update the WhatsApp number and support email here and it applies everywhere
 * (header, footer, contact CTAs, and per-property "Contact on WhatsApp" links).
 *
 * WhatsApp number must be in international format WITHOUT the leading "+", spaces,
 * or dashes. Example: Nigeria +234 801 234 5678  ->  "2348012345678"
 */
export const siteConfig = {
  name: 'Faith Property Management International LLC',
  shortName: 'Faith Property Management',
  logo: '/logo.png',
  tagline: 'Professional real estate brokerage and property management.',
  description:
    'Faith Property Management International LLC — real estate brokerage, property management, foreclosure and short sale resources, and commercial real estate practice, through a referral-based model.',

  // WhatsApp +1 (773) 397-2504 -> international format without "+", spaces or dashes
  whatsappNumber: '17733972504',
  supportEmail: 'richard.edwards@faithpropertymanagement.online',
  phoneDisplay: '+1 (773) 397-2504',
  // TODO: confirm the real business address/location with the client

  location: 'Chicago, Illinois',

  socials: {
    facebook: '#',
    instagram: '#',
    twitter: '#',
    linkedin: '#',
    youtube: '#',
  },
} as const;

/**
 * Build a WhatsApp deep link with a pre-filled message.
 */
export function whatsappLink(message: string): string {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  return `${base}?text=${encodeURIComponent(message)}`;
}

/**
 * Build a WhatsApp link pre-filled with a specific property enquiry.
 */
export function whatsappPropertyLink(
  propertyTitle: string,
  price: string
): string {
  return whatsappLink(
    `Hello ${siteConfig.name}, I'm interested in "${propertyTitle}" (${price}). Please share more details.`
  );
}
