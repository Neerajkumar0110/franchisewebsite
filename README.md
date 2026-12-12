# CLC Ecosystem Website

The Career Lab Consulting corporate website. It presents the company's two platforms in one place:

- **CLC One** — the CRM and business management platform (sales, calling, WhatsApp, LMS, HRMS, tasks, tickets, roles).
- **FranchiseX** — the franchise and referral management ecosystem (franchisors, franchisees, collaborators, candidate referrals, districts, documents, fees and EMI).

The site is static. Its only API call is the **Contact Us** form, which posts to the CLC One backend.

## Pages

| URL | Page |
|---|---|
| `/` | Home |
| `/about` | About Us |
| `/clc-one` | CLC One |
| `/franchisex` | FranchiseX |
| `/features` | Features & comparison |
| `/screenshots` | Product screenshots (filters + lightbox) |
| `/contact` | Contact Us (form → API); `?interest=CLC%20One` pre-selects the option |
| `/privacy-policy` | Privacy Policy |
| `/terms-and-conditions` | Terms & Conditions |
| anything else | 404 |

## Stack

Vite 6 · React 19 · React Router 7 · Framer Motion · Lucide icons · self-hosted Inter and Plus Jakarta Sans (Fontsource). Plain CSS with design tokens in `src/styles/global.css`.

## Run it

```bash
npm install
npm run dev        # http://localhost:5180 — uses .env.development (API at http://localhost:8888)
npm run build      # dist/ + dist/sitemap.xml + dist/robots.txt
npm run preview    # serve the build on http://localhost:5181
```

## Environment

Copy `.env.example` to `.env.production` (or `.env.production.local`) and set:

| Variable | What it is |
|---|---|
| `VITE_API_BASE_URL` | The CLC One backend that serves `POST /api/website/contact` — production: `https://clcone.careerlabconsulting.com` |
| `VITE_SITE_URL` | This website's public address, no trailing slash. Used for canonical links, Open Graph tags, `sitemap.xml` and `robots.txt`. The build stops if it is missing. |

The API base URL is read in exactly one place: `src/lib/api.js`.

## Contact API (in the CLC One backend)

`POST /api/website/contact` — `routes/appRoutes/websiteApi.js` in the clccrm repo.

- Body: `name, email, phone, company?, interest (CLC One | FranchiseX | Both | General Enquiry), subject, message`.
- Same validation as the form (`src/lib/validate.js`); 400 returns `errors` per field.
- 8 messages per IP per 10 minutes (`WEBSITE_CONTACT_LIMIT`), a hidden honeypot field for bots, and the same message within 10 minutes is not stored twice.
- Saved as `WebsiteEnquiry` (operationDb). Owner, Super Admin and Admin get an in-app notification and work enquiries in the CRM under **Website Enquiries** (`/website-enquiries`).
- Optional email copy: set `WEBSITE_ENQUIRY_EMAIL` (comma separated) in the backend `.env`.

## Content rules

- Every feature on the site exists in the CLC One or FranchiseX code. Copy lives in `src/data/content.js`.
- Company facts (email, phone, office, social links) live in `src/lib/site.js` and come from the official websites.
- Screenshots in `public/screenshots` are real captures of the live products. Images labelled **“Illustrative view — not a screenshot”** are CSS visualisations, not product screenshots.
- To refresh screenshots: put PNGs in `assets-src/` and run `npm run images`.

## Deploy (static hosting)

Any static host works. It must send every unknown path to `index.html` (single-page app). For nginx:

```nginx
server {
    server_name your-domain;
    root /var/www/clc-ecosystem-website/dist;
    index index.html;
    location = /index.html { add_header Cache-Control "no-store, must-revalidate"; }
    location /assets/ { expires 1y; add_header Cache-Control "public, immutable"; try_files $uri =404; }
    location /screenshots/ { expires 30d; try_files $uri =404; }
    location / { try_files $uri $uri/ /index.html; }
}
```
