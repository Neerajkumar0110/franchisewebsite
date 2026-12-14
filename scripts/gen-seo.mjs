// Writes dist/sitemap.xml and dist/robots.txt after `vite build`, using
// VITE_SITE_URL from the environment or .env.production(.local).
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

function envFile(name) {
  if (!existsSync(name)) return {};
  return Object.fromEntries(
    readFileSync(name, 'utf8')
      .split(/\r?\n/)
      .map((l) => l.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/))
      .filter(Boolean)
      .map((m) => [m[1], m[2].replace(/^["']|["']$/g, '')])
  );
}
const env = { ...envFile('.env'), ...envFile('.env.production'), ...envFile('.env.production.local'), ...process.env };
const site = String(env.VITE_SITE_URL || '').replace(/\/+$/, '');
if (!/^https?:\/\//.test(site)) {
  console.error('gen-seo: set VITE_SITE_URL (e.g. in .env.production) — sitemap.xml and robots.txt need the site address.');
  process.exit(1);
}
if (/example\.com/.test(site)) console.warn('gen-seo: VITE_SITE_URL is still the example address — set the real domain before going live.');

const routes = [
  ['/', '1.0', 'weekly'],
  ['/about', '0.8', 'monthly'],
  ['/clc-one', '0.9', 'monthly'],
  ['/franchisex', '0.9', 'monthly'],
  ['/features', '0.8', 'monthly'],
  ['/screenshots', '0.7', 'monthly'],
  ['/contact', '0.8', 'yearly'],
  ['/build-website', '0.8', 'monthly'],
  ['/privacy-policy', '0.3', 'yearly'],
  ['/terms-and-conditions', '0.3', 'yearly'],
];
const today = new Date().toISOString().slice(0, 10);
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(([p, pr, f]) => `  <url><loc>${site}${p}</loc><lastmod>${today}</lastmod><changefreq>${f}</changefreq><priority>${pr}</priority></url>`).join('\n')}
</urlset>
`;
writeFileSync('dist/sitemap.xml', xml);
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nDisallow: /build-website/edit/\nDisallow: /site-preview/\n\nSitemap: ${site}/sitemap.xml\n`);
console.log(`gen-seo: sitemap.xml (${routes.length} pages) and robots.txt for ${site}`);
