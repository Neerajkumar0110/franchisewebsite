import { Link } from 'react-router-dom';
import { Seo, Reveal } from '../components/ui';
import { COMPANY, LEGAL_UPDATED } from '../lib/site';

function LegalPage({ title, path, description, intro, sections }) {
  return (
    <>
      <Seo title={title} path={path} description={description} />
      <section className="hero" style={{ paddingBottom: 24 }}>
        <div className="glow" aria-hidden="true" style={{ background: 'radial-gradient(700px 320px at 20% 0%, rgba(91,140,255,.14), transparent 65%)' }} />
        <div className="container stack gap-16" style={{ position: 'relative' }}>
          <Reveal><p className="eyebrow">Legal</p></Reveal>
          <Reveal delay={0.05}><h1 className="h1 h1-sm">{title}</h1></Reveal>
          <Reveal delay={0.1}><p className="small" style={{ margin: 0 }}>Last updated: {LEGAL_UPDATED}</p></Reveal>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container legal-grid">
          <article className="prose">
            <p>{intro}</p>
            {sections.map((s) => (
              <section key={s.id} aria-labelledby={s.id}>
                <h2 id={s.id}>{s.title}</h2>
                {s.body}
              </section>
            ))}
          </article>
          <nav className="toc" aria-label="On this page">
            <span className="small" style={{ fontWeight: 700, color: 'var(--text-2)', marginBottom: 6 }}>On this page</span>
            {sections.map((s) => <a key={s.id} href={`#${s.id}`}>{s.title}</a>)}
          </nav>
        </div>
      </section>
    </>
  );
}

const contactBlock = (
  <p>
    Email <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>, call <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>, or write to us at {COMPANY.office}. You can also use our <Link to="/contact">contact form</Link>.
  </p>
);

export function PrivacyPolicy() {
  const sections = [
    { id: 'who', title: 'Who we are', body: <p>This website is run by {COMPANY.name} (“CLC”, “we”, “us”). It presents our two platforms, CLC One and FranchiseX. This policy explains what information this website collects and what we do with it.</p> },
    {
      id: 'collect',
      title: 'Information we collect',
      body: (
        <>
          <p><strong>Information you give us.</strong> When you send the Contact Us form we receive your name, email address, phone number, company or organisation (optional), what you are interested in, a subject and your message.</p>
          <p><strong>Information sent automatically with the form.</strong> Our server records the internet (IP) address and browser details the request came from, and the page you sent the form from. We use this to keep the form safe from spam and abuse.</p>
          <p><strong>What we do not collect.</strong> This website does not use analytics, advertising or social-media tracking tools, and it does not ask you to create an account. Browsing the pages without sending the form does not give us your personal details.</p>
        </>
      ),
    },
    {
      id: 'use',
      title: 'How we use your information',
      body: (
        <ul>
          <li>To reply to your enquiry by email or phone.</li>
          <li>To pass your enquiry to the right CLC team — CLC One, FranchiseX or general enquiries.</li>
          <li>To keep a record of enquiries we have received and how we handled them.</li>
          <li>To protect the form from spam, duplicate submissions and misuse.</li>
        </ul>
      ),
    },
    {
      id: 'consent',
      title: 'Your consent',
      body: <p>By sending the Contact Us form you agree that we may use the details you provide to respond to you about your enquiry. You can withdraw that consent at any time by writing to us; we will then stop contacting you about it.</p>,
    },
    {
      id: 'sharing',
      title: 'Sharing',
      body: (
        <>
          <p>We do not sell or rent your personal information. Enquiries are seen only by authorised members of the CLC team who handle them.</p>
          <p>We use service providers to host our systems and deliver email. They process information only to provide those services to us. We may also disclose information where the law requires it.</p>
        </>
      ),
    },
    {
      id: 'cookies',
      title: 'Cookies and similar technologies',
      body: <p>This website does not set cookies for tracking or advertising. Its pages, fonts and images are served from our own servers, without third-party embeds. Your browser may keep its own cache of the pages to load them faster.</p>,
    },
    {
      id: 'third-party',
      title: 'Third-party services and links',
      body: <p>This website links to other sites — the CLC One and FranchiseX websites, and our profiles on LinkedIn, Instagram, Facebook, YouTube, X and WhatsApp. When you follow such a link, that site’s own privacy policy applies.</p>,
    },
    {
      id: 'security',
      title: 'Data protection',
      body: <p>The form is sent over an encrypted (HTTPS) connection. Stored enquiries can be opened only by staff whose role allows it, and the form is protected against automated and repeated submissions. No method of sending or storing data over the internet is completely secure, but we take reasonable steps to protect your information.</p>,
    },
    {
      id: 'retention',
      title: 'Data retention',
      body: <p>We keep an enquiry for as long as we need it to respond to you and to keep a record of our communication with you. You can ask us to delete your enquiry at any time and we will do so unless we must keep it by law.</p>,
    },
    {
      id: 'rights',
      title: 'Your rights',
      body: (
        <ul>
          <li>Ask what information we hold about you from this website.</li>
          <li>Ask us to correct information that is wrong.</li>
          <li>Ask us to delete your information.</li>
          <li>Withdraw your consent to be contacted.</li>
        </ul>
      ),
    },
    { id: 'children', title: 'Children', body: <p>This website is meant for businesses, partners and adults. If you are under 18, please ask a parent or guardian to contact us for you.</p> },
    { id: 'changes', title: 'Changes to this policy', body: <p>We may update this policy when the website or the law changes. The date at the top of this page shows when it was last updated.</p> },
    { id: 'contact', title: 'Contact us', body: <>{contactBlock}<p>For privacy requests, please mention “Privacy” in your subject so we can route it quickly.</p></> },
  ];
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy-policy"
      description="How the Career Lab Consulting website collects and uses the information you send through the Contact Us form."
      intro="Your privacy matters to us. This page explains, in plain words, what this website collects, why, and the choices you have."
      sections={sections}
    />
  );
}

export function Terms() {
  const sections = [
    { id: 'use', title: 'Website usage', body: <p>By using this website you agree to these terms. If you do not agree, please do not use the website. These terms cover this website only; use of a CLC One or FranchiseX account is governed by the agreement or terms that come with that account.</p> },
    {
      id: 'ip',
      title: 'Intellectual property',
      body: <p>The text, design, graphics, logos, screenshots and other content on this website belong to {COMPANY.name} or are used with permission. “Career Lab Consulting”, “CLC One” and “FranchiseX” and their logos are our names and marks. You may view and share pages for your own information, but you may not copy, modify or reuse the content for commercial purposes without our written permission.</p>,
    },
    {
      id: 'product',
      title: 'Product information',
      body: (
        <>
          <p>We describe CLC One and FranchiseX as accurately as we can, but features, screens and availability change as the products develop. Screenshots show the product at the time they were captured. Images marked “Illustrative view” are visual explanations, not screenshots.</p>
          <p>Nothing on this website is an offer or a binding commitment. Prices, fees, EMI rules, commission rates and partner terms are confirmed separately in writing.</p>
        </>
      ),
    },
    {
      id: 'acceptable',
      title: 'Acceptable use',
      body: (
        <ul>
          <li>Do not try to break, overload or gain unauthorised access to the website or its servers.</li>
          <li>Do not send spam, false information or someone else’s details through the contact form.</li>
          <li>Do not use automated tools to copy the website’s content in bulk.</li>
          <li>Do not use the website for anything unlawful.</li>
        </ul>
      ),
    },
    { id: 'links', title: 'Third-party links', body: <p>Links to other websites are provided for convenience. We do not control those sites and are not responsible for their content or practices.</p> },
    {
      id: 'liability',
      title: 'Limitation of liability',
      body: <p>This website is provided “as is”. We work to keep it accurate and available, but we do not guarantee that it will always be error-free or uninterrupted. To the extent the law allows, {COMPANY.name} is not liable for any loss arising from the use of, or inability to use, this website or from relying on its content.</p>,
    },
    { id: 'changes', title: 'Changes to these terms', body: <p>We may update these terms from time to time. The date at the top of this page shows when they were last updated, and continued use of the website means you accept the updated terms.</p> },
    { id: 'contact', title: 'Contact details', body: contactBlock },
  ];
  return (
    <LegalPage
      title="Terms & Conditions"
      path="/terms-and-conditions"
      description="The terms for using the Career Lab Consulting website, which presents CLC One and FranchiseX."
      intro="Please read these terms before using this website. They are written to be short and clear."
      sections={sections}
    />
  );
}
