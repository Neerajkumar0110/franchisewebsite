import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { LayoutDashboard, Network, MapPin } from 'lucide-react';
import mark from '../assets/clc-mark.png';
import { Seo, Reveal, Stagger, StaggerItem, Counter, SectionHead, BrowserFrame, IconTile, ArrowLink, CtaBand } from '../components/ui';
import { Timeline, ComparisonTable } from '../components/blocks';
import Gallery from '../components/Gallery';
import { CLC_MODULES, ABOUT_PILLARS, BUSINESS_LINES, BUSINESS_URLS, MORE_ABOUT_URL, GLANCE, COMPARISON, CLC_STEPS, FX_STEPS, WHY, FX_ROLES, shotSrc } from '../data/content';
import { CircleCheck, Users, FileText, IndianRupee, Wallet, BarChart3 } from 'lucide-react';

const CLC_BULLETS = ['Lead management', 'Sales operations', 'Cloud calling & WhatsApp', 'LMS & live classes', 'HR, attendance & tasks', 'Business workflows'];
const FX_BULLETS = ['Franchisor & franchisee management', 'District & state allocation', 'Collaborator partners', 'Candidate referrals', 'Admissions, fees & EMI', 'Role-based dashboards'];
const FX_CHIPS = [[Users, 'Referral tracking'], [FileText, 'Document verification'], [IndianRupee, 'Fees & EMI'], [Wallet, 'Earnings & payouts'], [MapPin, 'District allocation'], [BarChart3, 'Reports & CSV']];

function Bullets({ items, tone }) {
  return (
    <ul className="check-grid" style={{ margin: 0, padding: 0, listStyle: 'none' }}>
      {items.map((b) => (
        <li key={b} style={{ display: 'flex', gap: 9, alignItems: 'center', fontSize: 14.5, color: '#d3dbea' }}>
          <CircleCheck size={17} strokeWidth={2} color={tone === 'teal' ? '#5eead4' : '#7ca3ff'} aria-hidden="true" style={{ flex: 'none' }} />
          {b}
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  const reduce = useReducedMotion();
  const float = reduce ? {} : { animate: { y: [0, -8, 0] }, transition: { duration: 6, repeat: Infinity, ease: 'easeInOut' } };
  return (
    <>
      <Seo
        path="/"
        description="Career Lab Consulting builds CLC One, a CRM and business management platform, and FranchiseX, a franchise and referral management ecosystem — one ecosystem, two platforms."
      />

      {/* ===== Hero ===== */}
      <section className="hero">
        <div className="glow" aria-hidden="true" style={{ background: 'radial-gradient(900px 480px at 22% 8%, rgba(91,140,255,.22), transparent 60%), radial-gradient(760px 420px at 82% 18%, rgba(45,212,191,.14), transparent 62%)' }} />
        <div className="grid-bg" aria-hidden="true" />
        <div className="container stack center gap-24" style={{ position: 'relative', textAlign: 'center' }}>
          <Reveal>
            <span className="hero-badge">
              <img src={mark} alt="" width="22" height="22" />
              Career Lab Consulting · One ecosystem, two platforms
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="h1" style={{ maxWidth: 1020 }}>
              Empowering Businesses, People &amp; Opportunities Through <span className="accent-blue">Technology</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lead" style={{ maxWidth: 720, marginInline: 'auto' }}>
              One ecosystem. Two powerful platforms. Smarter business management and scalable franchise opportunities.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="row gap-12" style={{ justifyContent: 'center' }}>
            <ArrowLink to="/clc-one" className="btn btn-primary btn-lg">Explore CLC One</ArrowLink>
            <ArrowLink to="/franchisex" className="btn btn-ghost btn-ghost-teal btn-lg">Explore FranchiseX</ArrowLink>
            <Link to="/features" className="btn btn-text btn-lg">Discover Our Solutions</Link>
          </Reveal>

          <div className="grid-auto" style={{ '--min': '480px', '--gap': '28px', width: '100%', marginTop: 40 }}>
            <Reveal delay={0.2}>
              <motion.article className="product-card blue hover-lift" style={{ height: '100%' }}>
                <div className="row gap-16">
                  <IconTile icon={LayoutDashboard} size="lg" />
                  <div className="stack" style={{ gap: 2 }}>
                    <h2 className="h3" style={{ fontSize: 26 }}>CLC One</h2>
                    <span style={{ fontSize: 14, color: '#9dbbff', fontWeight: 600 }}>CRM &amp; Business Management Platform</span>
                  </div>
                </div>
                <Bullets items={CLC_BULLETS} />
                <Link to="/clc-one" aria-label="Explore CLC One" style={{ display: 'block', marginTop: 'auto' }}>
                  <motion.div {...float}>
                    <BrowserFrame src={shotSrc('clcone-login')} alt="CLC One sign-in screen" label="clcone.careerlabconsulting.com" glow="blue" eager />
                  </motion.div>
                </Link>
              </motion.article>
            </Reveal>
            <Reveal delay={0.28}>
              <article className="product-card teal hover-lift teal" style={{ height: '100%' }}>
                <div className="row gap-16">
                  <IconTile icon={Network} tone="teal" size="lg" />
                  <div className="stack" style={{ gap: 2 }}>
                    <h2 className="h3" style={{ fontSize: 26 }}>FranchiseX</h2>
                    <span style={{ fontSize: 14, color: '#5eead4', fontWeight: 600 }}>Franchise &amp; Referral Management</span>
                  </div>
                </div>
                <Bullets items={FX_BULLETS} tone="teal" />
                <Link to="/franchisex" aria-label="Explore FranchiseX" style={{ display: 'block', marginTop: 'auto' }}>
                  <motion.div {...(reduce ? {} : { animate: { y: [0, -8, 0] }, transition: { duration: 6, delay: 1.2, repeat: Infinity, ease: 'easeInOut' } })}>
                    <BrowserFrame src={shotSrc('franchisex-home')} alt="FranchiseX home page" label="franchisex.careerlabconsulting.com" glow="teal" eager />
                  </motion.div>
                </Link>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== At a glance ===== */}
      <section aria-label="At a glance" style={{ padding: '8px 0 24px' }}>
        <div className="container">
          <Reveal className="stats ac-grid">
            {GLANCE.map((g) => (
              <div key={g.label} className="stat">
                <b><Counter value={g.value} /></b>
                <span>{g.label}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ===== About ===== */}
      <section className="section" id="about">
        <div className="container split">
          <Reveal className="stack gap-20">
            <p className="eyebrow">About Career Lab Consulting</p>
            <h2 className="h2">Technology that runs our business — and helps our partners grow theirs.</h2>
            <p className="lead">
              Career Lab Consulting works across training, hiring, freelancing, AI development and SaaS products. CLC One is the platform our own teams use every day — sales, calling, classes, HR and support in one place. FranchiseX extends that ecosystem to franchise partners across India.
            </p>
            <div className="row gap-8 ac-grid">
              {BUSINESS_LINES.map((l) =>
                BUSINESS_URLS[l].startsWith('/') ? (
                  <Link key={l} to={BUSINESS_URLS[l]} className="chip">{l}</Link>
                ) : (
                  <a key={l} href={BUSINESS_URLS[l]} className="chip">{l}</a>
                )
              )}
            </div>
            <div><ArrowLink to={MORE_ABOUT_URL} sameTab className="btn btn-ghost ac-btn">More about us</ArrowLink></div>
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

      {/* ===== CLC One modules ===== */}
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container stack gap-40">
          <div className="section-head-row">
            <SectionHead eyebrow="CLC One" title="Intelligent CRM & Business Management" lead="Every department works in one system — each person sees only the modules their role allows." />
            <ArrowLink to="/clc-one">See every module</ArrowLink>
          </div>
          <Stagger className="grid-auto ac-grid" style={{ '--min': '270px' }}>
            {CLC_MODULES.map((m) => (
              <StaggerItem key={m.title}>
                <Link to="/clc-one" className="card card-grad hover-lift ac-card stack gap-12" style={{ height: '100%', display: 'flex' }}>
                  <IconTile icon={m.icon} />
                  <h3 className="card-title">{m.title}</h3>
                  <p className="card-text">{m.text}</p>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ===== FranchiseX overview ===== */}
      <section className="section section-line section-tint-teal">
        <div className="container split">
          <Reveal className="stack gap-20">
            <p className="eyebrow teal">FranchiseX</p>
            <h2 className="h2">A smarter franchise &amp; referral ecosystem</h2>
            <p className="lead">
              Franchisors, franchisees and collaborators each get their own dashboard. Candidate referrals move from the first form to verified documents, admission and fees — with every district accounted for.
            </p>
            <div className="grid-auto" style={{ '--min': '160px', '--gap': '12px' }}>
              {FX_ROLES.filter((r) => r.tone === 'teal').map((r) => (
                <div key={r.title} className="card" style={{ padding: 16, borderColor: 'rgba(94,234,212,.22)', background: 'rgba(45,212,191,.06)' }}>
                  <b style={{ display: 'block', fontSize: 15, color: '#ccfbf1' }}>{r.title}</b>
                  <span style={{ fontSize: 12.5, lineHeight: 1.5, color: 'var(--muted)' }}>{r.text}</span>
                </div>
              ))}
            </div>
            <div className="row gap-8">
              {FX_CHIPS.map(([I, t]) => (
                <span key={t} className="chip"><I size={15} color="#5eead4" aria-hidden="true" />{t}</span>
              ))}
            </div>
            <div><ArrowLink to="/franchisex" className="btn btn-ghost btn-ghost-teal btn-lg">Explore FranchiseX</ArrowLink></div>
          </Reveal>
          <Reveal delay={0.1} style={{ position: 'relative' }}>
            <BrowserFrame src={shotSrc('fx-franchise')} alt="FranchiseX franchise opportunities page" label="franchisex.careerlabconsulting.com/franchise" glow="teal" />
            <div className="float-card">
              <IconTile icon={MapPin} tone="teal" />
              <span className="stack" style={{ gap: 2 }}>
                <b style={{ fontSize: 14 }}>District-wise allocation</b>
                <span className="small" style={{ fontSize: 12.5 }}>728 districts · PIN code lookup</span>
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== Comparison ===== */}
      <section className="section" id="solutions">
        <div className="container container-narrow stack gap-40">
          <SectionHead center eyebrow="Which platform is for you" tone="plain" title="Two platforms, one ecosystem" lead="CLC One runs the business. FranchiseX grows it through partners. Both share the same sign-in style and the same CLC team behind them." />
          <Reveal><ComparisonTable rows={COMPARISON} /></Reveal>
        </div>
      </section>

      {/* ===== How it works ===== */}
      <section className="section section-line">
        <div className="container stack gap-40">
          <SectionHead center eyebrow="How it works" tone="plain" title="From first step to measurable results" />
          <div className="grid-auto" style={{ '--min': '480px', '--gap': '28px' }}>
            <Reveal className="card card-pad-lg stack gap-24">
              <h3 className="h3 row gap-12"><span className="dot blue" aria-hidden="true" />CLC One workflow</h3>
              <Timeline steps={CLC_STEPS} />
            </Reveal>
            <Reveal delay={0.08} className="card card-pad-lg stack gap-24">
              <h3 className="h3 row gap-12"><span className="dot teal" aria-hidden="true" />FranchiseX workflow</h3>
              <Timeline steps={FX_STEPS} tone="teal" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== Why CLC ===== */}
      <section className="section">
        <div className="container stack gap-40">
          <SectionHead eyebrow="Why choose CLC" title="Built around how the work actually happens" />
          <Stagger className="grid-auto ac-grid" style={{ '--min': '260px' }}>
            {WHY.map((w) => (
              <StaggerItem key={w.title} className="card hover-lift stack gap-12">
                <w.icon size={26} strokeWidth={1.7} color="#9dbbff" aria-hidden="true" />
                <h3 className="card-title">{w.title}</h3>
                <p className="card-text">{w.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ===== Screenshot teaser ===== */}
      <section className="section section-line">
        <div className="container stack gap-40">
          <div className="section-head-row">
            <SectionHead eyebrow="Product screenshots" tone="plain" title="See the real product" lead="Captured from the live CLC One and FranchiseX sites." />
            <ArrowLink to="/screenshots">Open the gallery</ArrowLink>
          </div>
          <Gallery limit={3} showFilters={false} />
        </div>
      </section>

      <CtaBand title="Talk to us about CLC One or FranchiseX" text="Tell us what you need — a walkthrough of CLC One, a franchise opportunity, or both. Our team will get back to you." />
    </>
  );
}
