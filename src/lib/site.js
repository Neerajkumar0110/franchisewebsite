// Company facts used across the site. Every value here is verified:
// email, phone, WhatsApp, office and social links are the ones published on
// careerlabconsulting.com and franchisex.careerlabconsulting.com.
// Do not add a fact here unless it can be pointed to.
export const COMPANY = {
  name: 'Career Lab Consulting',
  short: 'CLC',
  email: 'info@careerlabconsulting.com',
  phone: '+91 87002 36923',
  phoneHref: 'tel:+918700236923',
  whatsapp: 'https://wa.me/918700236923',
  office: '5th Floor, Cyber Green Part-1, DLF Building No-2, Sector 25, Gurugram 122002, India',
  website: 'https://www.careerlabconsulting.com',
};

export const PRODUCTS = {
  clcOne: { name: 'CLC One', url: 'https://clcone.careerlabconsulting.com' },
  franchiseX: { name: 'FranchiseX', url: 'https://franchisex.careerlabconsulting.com' },
};

export const SOCIALS = [
  { key: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/38144534' },
  { key: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/careerlabconsultingofficial' },
  { key: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/careerlabconsultingofficial' },
  { key: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@careerlabconsulting4691' },
  { key: 'x', label: 'X (Twitter)', href: 'https://x.com/CareerLabConsul' },
  { key: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/918700236923' },
];

export const SITE_URL = String(import.meta.env.VITE_SITE_URL || '').replace(/\/+$/, '');
export const LEGAL_UPDATED = '12 December 2026';
