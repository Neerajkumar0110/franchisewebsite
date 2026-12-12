import { useSearchParams } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Seo, Reveal, IconTile } from '../components/ui';
import ContactForm from '../components/ContactForm';
import { BrandIcon } from '../components/BrandIcons';
import { COMPANY } from '../lib/site';

const NEXT = ['Your message reaches the Career Lab Consulting team.', 'The right person — CLC One or FranchiseX — picks it up.', 'We reply by email or phone.'];

export default function Contact() {
  const [params] = useSearchParams();
  return (
    <>
      <Seo title="Contact Us" path="/contact" description="Contact Career Lab Consulting about CLC One, FranchiseX or a general enquiry. Email info@careerlabconsulting.com or call +91 87002 36923." />
      <section className="hero" style={{ paddingBottom: 'clamp(64px, 8vw, 100px)' }}>
        <div className="glow" aria-hidden="true" style={{ background: 'radial-gradient(700px 400px at 15% 10%, rgba(91,140,255,.18), transparent 60%), radial-gradient(600px 360px at 90% 80%, rgba(45,212,191,.12), transparent 60%)' }} />
        <div className="container" style={{ position: 'relative', display: 'flex', flexWrap: 'wrap', gap: 48, alignItems: 'flex-start' }}>
          <Reveal className="stack gap-24" style={{ flex: '1 1 360px', minWidth: 0 }}>
            <div className="stack gap-16">
              <p className="eyebrow">Contact us</p>
              <h1 className="h1 h1-sm">Let’s talk about what you need</h1>
              <p className="lead">A walkthrough of CLC One, a franchise opportunity with FranchiseX, or a general question — send it here and our team will reply.</p>
            </div>
            <div className="stack gap-12">
              <a href={`mailto:${COMPANY.email}`} className="card row gap-12" style={{ padding: '16px 18px', color: 'var(--text)', flexWrap: 'nowrap' }}>
                <IconTile icon={Mail} />
                <span className="stack" style={{ gap: 2, minWidth: 0 }}><span className="small">Email</span><b style={{ fontSize: 15, overflowWrap: 'anywhere' }}>{COMPANY.email}</b></span>
              </a>
              <a href={COMPANY.phoneHref} className="card row gap-12" style={{ padding: '16px 18px', color: 'var(--text)', flexWrap: 'nowrap' }}>
                <IconTile icon={Phone} tone="teal" />
                <span className="stack" style={{ gap: 2 }}><span className="small">Phone</span><b style={{ fontSize: 15 }}>{COMPANY.phone}</b></span>
              </a>
              <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" className="card row gap-12" style={{ padding: '16px 18px', color: 'var(--text)', flexWrap: 'nowrap' }}>
                <span className="icon-tile teal" aria-hidden="true"><BrandIcon name="whatsapp" size={19} /></span>
                <span className="stack" style={{ gap: 2 }}><span className="small">WhatsApp</span><b style={{ fontSize: 15 }}>Chat with us</b></span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <div className="card row gap-12" style={{ padding: '16px 18px', flexWrap: 'nowrap', alignItems: 'flex-start' }}>
                <IconTile icon={MapPin} />
                <span className="stack" style={{ gap: 2 }}><span className="small">Office</span><span style={{ fontSize: 14.5, lineHeight: 1.5 }}>{COMPANY.office}</span></span>
              </div>
            </div>
            <div className="card stack gap-16">
              <b style={{ fontSize: 15 }}>What happens next</b>
              <ol className="stack gap-12" style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                {NEXT.map((t, i) => (
                  <li key={t} className="row gap-12" style={{ flexWrap: 'nowrap', alignItems: 'flex-start' }}>
                    <span className="tl-num" style={{ width: 26, height: 26, fontSize: 13 }} aria-hidden="true">{i + 1}</span>
                    <span style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--text-2)' }}>{t}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
          <Reveal delay={0.08} style={{ flex: '1.3 1 520px', minWidth: 0 }}>
            <ContactForm defaultInterest={params.get('interest') || ''} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
