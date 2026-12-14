// Build Your Website — the shape of a generated site and how a first version is made
// from the client's requirements. The backend (clccrm websiteBuildApi.js) accepts the
// same section types / item fields and cleans everything again on save.

export const uid = () => Math.random().toString(36).slice(2, 10);

// sections that hold cards — a card can be dragged between any of these
export const CARD_SECTIONS = ['services', 'features', 'stats', 'gallery', 'team', 'testimonials', 'pricing', 'faq'];

export const SECTION_INFO = {
  hero: { label: 'Hero banner', hint: 'Big title at the top' },
  about: { label: 'About us', hint: 'Your story with a photo' },
  services: { label: 'Services', hint: 'What you offer, as cards' },
  features: { label: 'Why choose us', hint: 'Reasons to pick you' },
  stats: { label: 'Numbers', hint: 'Years, customers, projects' },
  gallery: { label: 'Gallery', hint: 'Photos of your work' },
  team: { label: 'Team', hint: 'People behind the business' },
  testimonials: { label: 'Reviews', hint: 'What customers say' },
  pricing: { label: 'Pricing', hint: 'Plans or packages' },
  faq: { label: 'FAQ', hint: 'Common questions' },
  cta: { label: 'Call to action', hint: 'A strong closing banner' },
  contact: { label: 'Contact', hint: 'Phone, email, address, map' },
};

// which card fields each section shows, with the label the editor uses
export const ITEM_FIELDS = {
  services: [['icon', 'Icon'], ['title', 'Title'], ['text', 'Description', 'long'], ['image', 'Photo (optional)']],
  features: [['icon', 'Icon'], ['title', 'Title'], ['text', 'Description', 'long']],
  stats: [['value', 'Number (e.g. 500+)'], ['title', 'Label']],
  gallery: [['image', 'Photo'], ['title', 'Caption']],
  team: [['image', 'Photo'], ['title', 'Name'], ['meta', 'Role'], ['text', 'Short bio', 'long']],
  testimonials: [['text', 'Review', 'long'], ['title', 'Customer name'], ['meta', 'Place or company']],
  pricing: [['title', 'Plan name'], ['value', 'Price'], ['meta', 'Badge (e.g. Popular)'], ['text', 'What is included — one per line', 'long'], ['link', 'Button link (optional)']],
  faq: [['title', 'Question'], ['text', 'Answer', 'long']],
};

export const SECTION_FIELDS = {
  hero: [['heading', 'Title'], ['subheading', 'Subtitle', 'long'], ['ctaText', 'Button text'], ['ctaLink', 'Button link'], ['cta2Text', 'Second button text'], ['cta2Link', 'Second button link'], ['image', 'Background photo'], ['layout', 'Layout']],
  about: [['heading', 'Title'], ['text', 'Text', 'long'], ['image', 'Photo'], ['layout', 'Photo side']],
  cta: [['heading', 'Title'], ['subheading', 'Text', 'long'], ['ctaText', 'Button text'], ['ctaLink', 'Button link']],
  contact: [['heading', 'Title'], ['subheading', 'Text', 'long']],
};
for (const t of CARD_SECTIONS) SECTION_FIELDS[t] = [['heading', 'Title'], ['subheading', 'Subtitle', 'long']];

export const ICON_NAMES = ['star', 'check', 'shield', 'zap', 'heart', 'award', 'clock', 'users', 'truck', 'wrench', 'leaf', 'sparkles', 'phone', 'mail', 'map', 'camera', 'book', 'briefcase', 'home', 'smile', 'target', 'trending', 'gift', 'coffee'];

export const FONTS = {
  modern: { label: 'Modern', css: "'Inter Variable', Inter, system-ui, sans-serif", head: "'Plus Jakarta Sans Variable', 'Inter Variable', system-ui, sans-serif" },
  classic: { label: 'Classic', css: "Georgia, 'Times New Roman', serif", head: "Georgia, 'Times New Roman', serif" },
  friendly: { label: 'Friendly', css: "'Trebuchet MS', 'Segoe UI', system-ui, sans-serif", head: "'Trebuchet MS', 'Segoe UI', system-ui, sans-serif" },
};

export const EMPTY_PROFILE = {
  businessName: '',
  tagline: '',
  industry: '',
  description: '',
  services: [],
  sectionsWanted: ['about', 'services', 'features', 'gallery', 'testimonials', 'faq', 'contact'],
  ownerName: '',
  email: '',
  phone: '',
  whatsapp: '',
  address: '',
  city: '',
  hours: '',
  hasDomain: true,
  domain: '',
  colors: { primary: '#2563eb', accent: '#f59e0b' },
  theme: 'light',
  font: 'modern',
  socials: {},
  logo: '',
  images: [],
  notes: '',
};

const item = (o) => ({ id: uid(), title: '', text: '', meta: '', value: '', icon: '', image: '', link: '', ...o });
const section = (type, o = {}) => ({ id: uid(), type, hidden: false, heading: '', subheading: '', text: '', image: '', ctaText: '', ctaLink: '', cta2Text: '', cta2Link: '', layout: '', tone: 'plain', items: [], ...o });

const digits = (p) => String(p || '').replace(/\D/g, '');
export const waLink = (p) => {
  const d = digits(p);
  if (!d) return '';
  return `https://wa.me/${d.length === 10 ? `91${d}` : d}`;
};
export const telLink = (p) => (digits(p) ? `tel:${String(p).replace(/[^\d+]/g, '')}` : '');

const SERVICE_ICONS = ['star', 'check', 'zap', 'award', 'heart', 'shield', 'target', 'sparkles', 'briefcase', 'wrench', 'leaf', 'gift'];

// first version of the site from the wizard answers. Text the client did not give us is
// marked sample: true — the editor shows it as "Example" and the admin sees how many are left.
export function generateSite(p) {
  const want = new Set(p.sectionsWanted || []);
  const name = p.businessName.trim();
  const imgs = p.images || [];
  const firstLine = (p.description || '').split(/(?<=[.!?])\s/)[0] || '';
  const contactLink = '#contact';
  const sections = [];

  sections.push(
    section('hero', {
      heading: p.tagline || name,
      subheading: p.tagline ? firstLine || `${name}${p.city ? ` · ${p.city}` : ''}` : firstLine,
      ctaText: p.whatsapp ? 'Chat on WhatsApp' : 'Contact us',
      ctaLink: p.whatsapp ? waLink(p.whatsapp) : contactLink,
      cta2Text: want.has('services') || p.services.length ? 'Our services' : '',
      cta2Link: want.has('services') || p.services.length ? '#services' : '',
      image: imgs[0] || '',
      layout: imgs[0] ? 'center' : 'left',
      tone: 'brand',
    })
  );

  if (want.has('about'))
    sections.push(section('about', { heading: `About ${name}`, text: p.description, image: imgs[1] || imgs[0] || '', layout: 'right' }));

  if (want.has('services') || p.services.length) {
    const list = p.services.length ? p.services : ['Your first service', 'Your second service', 'Your third service'];
    sections.push(
      section('services', {
        heading: 'Our services',
        subheading: p.industry ? `${p.industry}${p.city ? ` in ${p.city}` : ''}` : '',
        tone: 'soft',
        // the service names are the client's; the description is example text to replace
        items: list.map((s, i) => item({ title: s, text: `Tell your customers what ${s.toLowerCase()} includes and why it is good for them.`, icon: SERVICE_ICONS[i % SERVICE_ICONS.length], sample: true })),
      })
    );
  }

  if (want.has('features'))
    sections.push(
      section('features', {
        heading: `Why choose ${name}`,
        items: [
          item({ icon: 'award', title: 'Experienced team', text: 'Say how long you have been doing this and what you are known for.', sample: true }),
          item({ icon: 'smile', title: 'Customers first', text: 'Say how you look after every customer.', sample: true }),
          item({ icon: 'clock', title: 'On time', text: 'Say how quickly you respond or deliver.', sample: true }),
          item({ icon: 'shield', title: 'Fair pricing', text: 'Say what makes your prices clear and fair.', sample: true }),
        ],
      })
    );

  if (want.has('stats'))
    sections.push(
      section('stats', {
        tone: 'brand',
        items: [
          item({ value: '10+', title: 'Years of experience', sample: true }),
          item({ value: '500+', title: 'Happy customers', sample: true }),
          item({ value: '1,000+', title: 'Projects done', sample: true }),
          item({ value: '24/7', title: 'Support', sample: true }),
        ],
      })
    );

  if (want.has('gallery'))
    sections.push(
      section('gallery', {
        heading: 'Gallery',
        subheading: 'A look at our work.',
        items: imgs.length ? imgs.map((src, i) => item({ image: src, title: i === 0 ? name : '' })) : [1, 2, 3].map((n) => item({ title: `Photo ${n}`, sample: true })),
      })
    );

  if (want.has('team'))
    sections.push(
      section('team', {
        heading: 'Meet the team',
        items: [item({ title: p.ownerName || 'Your name', meta: 'Founder', text: 'A line about you.', sample: true })],
      })
    );

  if (want.has('testimonials'))
    sections.push(
      section('testimonials', {
        heading: 'What our customers say',
        tone: 'soft',
        items: [
          item({ text: 'Paste a real review from a customer here.', title: 'Customer name', meta: p.city || 'City', sample: true }),
          item({ text: 'Paste another real review here.', title: 'Customer name', meta: p.city || 'City', sample: true }),
          item({ text: 'One more review — real reviews build trust.', title: 'Customer name', meta: p.city || 'City', sample: true }),
        ],
      })
    );

  if (want.has('pricing'))
    sections.push(
      section('pricing', {
        heading: 'Plans & pricing',
        items: [
          item({ title: 'Basic', value: '₹999', text: 'What is included\nAnother thing included', sample: true }),
          item({ title: 'Standard', value: '₹1,999', meta: 'Popular', text: 'Everything in Basic\nMore included', sample: true }),
          item({ title: 'Premium', value: '₹3,999', text: 'Everything in Standard\nThe most included', sample: true }),
        ],
      })
    );

  if (want.has('faq')) {
    const reach = [p.phone && `call us on ${p.phone}`, p.whatsapp && 'message us on WhatsApp', p.email && `email ${p.email}`].filter(Boolean).join(', ');
    sections.push(
      section('faq', {
        heading: 'Frequently asked questions',
        items: [
          item({ title: 'How can I contact you?', text: reach ? `You can ${reach}.` : 'Add how customers can reach you.' }),
          ...(p.address || p.city ? [item({ title: 'Where are you located?', text: [p.address, p.city].filter(Boolean).join(', ') })] : []),
          ...(p.hours ? [item({ title: 'What are your working hours?', text: p.hours })] : []),
          item({ title: 'Add a question customers often ask', text: 'And its answer.', sample: true }),
        ],
      })
    );
  }

  if (want.has('cta'))
    sections.push(section('cta', { heading: 'Ready to get started?', subheading: `Talk to ${name} today.`, ctaText: p.whatsapp ? 'Chat on WhatsApp' : 'Contact us', ctaLink: p.whatsapp ? waLink(p.whatsapp) : contactLink, tone: 'brand' }));

  // every site ends with the contact details
  sections.push(section('contact', { heading: 'Get in touch', subheading: p.hours ? `Open ${p.hours}` : '' }));

  return { sections };
}

// a fresh section from the "Add section" list
export function newSection(type, p = {}) {
  const base = section(type, { heading: SECTION_INFO[type]?.label || '' });
  if (type === 'hero') return { ...base, heading: p.businessName || 'Your title', subheading: 'A short line about what you do.', ctaText: 'Contact us', ctaLink: '#contact', tone: 'brand', sample: true };
  if (type === 'about') return { ...base, heading: 'About us', text: 'Tell your story.', layout: 'right', sample: true };
  if (type === 'cta') return { ...base, heading: 'Ready to get started?', subheading: 'One line that makes people act.', ctaText: 'Contact us', ctaLink: '#contact', tone: 'brand', sample: true };
  if (type === 'contact') return { ...base, heading: 'Get in touch' };
  if (CARD_SECTIONS.includes(type)) return { ...base, items: [newItem(type), newItem(type), newItem(type)] };
  return base;
}

export function newItem(type) {
  const s = { sample: true };
  if (type === 'stats') return item({ value: '100+', title: 'Label', ...s });
  if (type === 'gallery') return item({ title: 'Caption', ...s });
  if (type === 'team') return item({ title: 'Name', meta: 'Role', ...s });
  if (type === 'testimonials') return item({ text: 'A real customer review.', title: 'Customer name', ...s });
  if (type === 'pricing') return item({ title: 'Plan', value: '₹0', text: 'What is included', ...s });
  if (type === 'faq') return item({ title: 'Question?', text: 'Answer.', ...s });
  return item({ icon: 'star', title: 'Card title', text: 'A short description.', ...s });
}

// Shrinks a photo in the browser before upload (keeps saves small and fast).
export function shrinkImage(file, { max = 1400, quality = 0.82, keepAlpha = false } = {}) {
  return new Promise((resolve, reject) => {
    if (!file || !/^image\/(png|jpe?g|webp|gif)$/i.test(file.type)) {
      reject(new Error('Please choose a PNG, JPG or WebP image.'));
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      reject(new Error('That image is larger than 15 MB.'));
      return;
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
      const w = Math.max(1, Math.round(img.naturalWidth * scale));
      const h = Math.max(1, Math.round(img.naturalHeight * scale));
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const ctx = c.getContext('2d');
      if (!keepAlpha) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
      }
      ctx.drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      let out = c.toDataURL('image/webp', quality);
      if (!out.startsWith('data:image/webp')) out = keepAlpha ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', quality);
      resolve(out);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('That file could not be read as an image.'));
    };
    img.src = url;
  });
}
