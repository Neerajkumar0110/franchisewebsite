import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Seo, Reveal, Stagger, StaggerItem, SectionHead, BrowserFrame, IconTile, ArrowLink, CtaBand } from '../components/ui';
import { ABOUT_PILLARS, BUSINESS_LINES, BUSINESS_URLS, WHY, shotSrc } from '../data/content';
import { COMPANY } from '../lib/site';

const ECOSYSTEM = [
  ['Training Division', 'Internship and training programs, run through the CLC One LMS with live classes, projects and assessments.'],
  ['HireX', 'Hiring — including the Assessment & Hiring portal that tests college candidates with a proctored paper.'],
  ['FreelanceX', 'Freelance work and projects for learners and professionals.'],
  ['AI Development', 'Custom AI solutions and development services.'],
  ['SaaS Products', 'Software products built and run by Career Lab Consulting, including CLC One.'],
  ['FranchiseX', 'The franchise and referral network that brings CLC programs to districts across India.'],
];

export default function About() {
  return (
    <>
      <Seo title="About Us" path="/about" description="Career Lab Consulting works across training, hiring, freelancing, AI development and SaaS products — and builds CLC One and FranchiseX." />

      <section className="hero">
        <div className="glow" aria-hidden="true" style={{ background: 'radial-gradient(800px 420px at 20% 10%, rgba(91,140,255,.2), transparent 60%)' }} />
        <div className="container split" style={{ position: 'relative' }}>
          <div className="stack gap-24">
            <Reveal><p className="eyebrow">About Career Lab Consulting</p></Reveal>
            <Reveal delay={0.05}><h1 className="h1 h1-sm">Technology-driven solutions for business, education and growth</h1></Reveal>
            <Reveal delay={0.1}>
              <p className="lead">
                Career Lab Consulting brings training, hiring, freelancing, AI development and software under one roof. To run all of it, we built CLC One — and to take our programs to more cities, we built FranchiseX.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="row gap-8 ac-grid">
              {BUSINESS_LINES.map((l) =>
                BUSINESS_URLS[l].startsWith('/') ? (
                  <Link key={l} to={BUSINESS_URLS[l]} className="chip">{l}</Link>
                ) : (
                  <a key={l} href={BUSINESS_URLS[l]} className="chip">{l}</a>
                )
              )}
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <BrowserFrame src={shotSrc('fx-services')} alt="Career Lab Consulting services on the FranchiseX website" label="Our services — real screen" glow="blue" eager />
          </Reveal>
        </div>
      </section>

      <section className="section section-line">
        <div className="container stack gap-40">
          <SectionHead eyebrow="What we do" title="One company, one connected ecosystem" lead="Each line of business runs on the same platform, so a learner, a hire or a franchise partner is never lost between teams." />
          <Stagger className="grid-auto ac-grid" style={{ '--min': '300px' }}>
            {ECOSYSTEM.map(([t, d]) => (
              <StaggerItem key={t} className="card hover-lift stack gap-8">
                <h3 className="card-title">{t}</h3>
                <p className="card-text">{d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Reveal className="stack gap-20">
            <p className="eyebrow">Our approach</p>
            <h2 className="h2">Digital transformation we use ourselves first</h2>
            <p className="lead">
              Every feature in CLC One started as a real problem in our own teams — a missed call, a lost lead, a register no one trusted. We automate the repetitive work, give every person the access their role needs, and measure what happens.
            </p>
            <div className="row gap-12">
              <ArrowLink to="/clc-one" className="btn btn-primary">Explore CLC One</ArrowLink>
              <ArrowLink to="/franchisex" className="btn btn-ghost btn-ghost-teal">Explore FranchiseX</ArrowLink>
            </div>
          </Reveal>
          <Stagger className="grid-auto ac-grid" style={{ '--min': '220px' }}>
            {ABOUT_PILLARS.map((p) => (
              <StaggerItem key={p.title} className="card hover-lift stack gap-12">
                <IconTile icon={p.icon} />
                <h3 className="card-title">{p.title}</h3>
                <p className="card-text">{p.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section section-line">
        <div className="container stack gap-40">
          <SectionHead eyebrow="What we stand for" title="Principles behind both platforms" size="h2-sm" />
          <Stagger className="grid-auto ac-grid" style={{ '--min': '260px' }}>
            {WHY.slice(0, 4).map((w) => (
              <StaggerItem key={w.title} className="card hover-lift stack gap-12">
                <w.icon size={26} strokeWidth={1.7} color="#9dbbff" aria-hidden="true" />
                <h3 className="card-title">{w.title}</h3>
                <p className="card-text">{w.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <Reveal className="card card-pad-lg grid-auto" style={{ '--min': '240px', '--gap': '24px' }}>
            <a href={`mailto:${COMPANY.email}`} className="row gap-12" style={{ color: 'var(--text)', flexWrap: 'nowrap' }}>
              <IconTile icon={Mail} /><span className="stack" style={{ gap: 2 }}><span className="small">Email</span><b style={{ fontSize: 15 }}>{COMPANY.email}</b></span>
            </a>
            <a href={COMPANY.phoneHref} className="row gap-12" style={{ color: 'var(--text)', flexWrap: 'nowrap' }}>
              <IconTile icon={Phone} tone="teal" /><span className="stack" style={{ gap: 2 }}><span className="small">Phone</span><b style={{ fontSize: 15 }}>{COMPANY.phone}</b></span>
            </a>
            <div className="row gap-12" style={{ flexWrap: 'nowrap', alignItems: 'flex-start' }}>
              <IconTile icon={MapPin} /><span className="stack" style={{ gap: 2 }}><span className="small">Office</span><b style={{ fontSize: 14.5, fontWeight: 600, lineHeight: 1.5 }}>{COMPANY.office}</b></span>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand title="Work with Career Lab Consulting" text="Whether you want CLC One for your team or a FranchiseX partnership, start with a message." />
    </>
  );
}
