import { Link } from 'react-router-dom';
import { Seo, Reveal, Stagger, StaggerItem, SectionHead, IconTile, ArrowLink, CtaBand } from '../components/ui';
import { ComparisonTable } from '../components/blocks';
import { CLC_MODULES, CLC_MORE, FX_FEATURES, COMPARISON, WHY } from '../data/content';

// the "more" list repeats Finance and Support under other names — keep one of each
const CLC_ALL = [...CLC_MODULES, ...CLC_MORE.filter((m) => !['Finance & Payments', 'Support desk'].includes(m.title))];

export default function Features() {
  return (
    <>
      <Seo title="Features" path="/features" description="Every feature of CLC One and FranchiseX in one place — sales, calling, WhatsApp, LMS, HRMS and roles, plus franchise roles, referrals, districts, documents, fees, EMI and reports." />

      <section className="hero" style={{ paddingBottom: 40 }}>
        <div className="glow" aria-hidden="true" style={{ background: 'radial-gradient(800px 380px at 50% 0%, rgba(91,140,255,.18), transparent 65%)' }} />
        <div className="container stack center gap-20" style={{ position: 'relative', textAlign: 'center' }}>
          <Reveal><p className="eyebrow plain">Features &amp; solutions</p></Reveal>
          <Reveal delay={0.05}><h1 className="h1 h1-sm" style={{ maxWidth: 900 }}>Everything both platforms do, side by side</h1></Reveal>
          <Reveal delay={0.1}><p className="lead" style={{ maxWidth: 680, marginInline: 'auto' }}>Pick a platform to jump to its features, or compare them below.</p></Reveal>
          <Reveal delay={0.15} className="row gap-12" style={{ justifyContent: 'center' }}>
            <a href="#clc-one" className="btn btn-primary btn-lg">CLC One features</a>
            <a href="#franchisex" className="btn btn-ghost btn-ghost-teal btn-lg">FranchiseX features</a>
            <a href="#compare" className="btn btn-text btn-lg">Compare</a>
          </Reveal>
        </div>
      </section>

      <section className="section" id="clc-one" style={{ paddingTop: 40 }}>
        <div className="container stack gap-40">
          <div className="section-head-row">
            <SectionHead eyebrow="CLC One" title="CRM & business management" lead={`${CLC_ALL.length} capabilities across sales, communication, learning, people and security.`} />
            <ArrowLink to="/clc-one">Explore CLC One</ArrowLink>
          </div>
          <Stagger className="grid-auto ac-grid" style={{ '--min': '270px' }}>
            {CLC_ALL.map((m) => (
              <StaggerItem key={m.title} className="card card-grad hover-lift stack gap-12">
                <IconTile icon={m.icon} />
                <h3 className="card-title">{m.title}</h3>
                <p className="card-text">{m.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section section-line section-tint-teal" id="franchisex">
        <div className="container stack gap-40">
          <div className="section-head-row">
            <SectionHead eyebrow="FranchiseX" tone="teal" title="Franchise & referral management" lead={`${FX_FEATURES.length} capabilities from partner sign-up to admission, fees and payouts.`} />
            <ArrowLink to="/franchisex" className="btn btn-ghost btn-ghost-teal">Explore FranchiseX</ArrowLink>
          </div>
          <Stagger className="grid-auto ac-grid" style={{ '--min': '270px' }}>
            {FX_FEATURES.map((m) => (
              <StaggerItem key={m.title} className="card hover-lift teal stack gap-12">
                <IconTile icon={m.icon} tone="teal" />
                <h3 className="card-title">{m.title}</h3>
                <p className="card-text">{m.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section" id="compare">
        <div className="container container-narrow stack gap-40">
          <SectionHead center eyebrow="Compare" tone="plain" title="CLC One or FranchiseX?" lead="CLC One runs the business. FranchiseX grows it through partners." />
          <Reveal><ComparisonTable rows={COMPARISON} /></Reveal>
          <p className="small" style={{ textAlign: 'center', margin: 0 }}>
            Not sure which fits? <Link to="/contact?interest=Both">Tell us what you need</Link> and we will point you to the right one.
          </p>
        </div>
      </section>

      <section className="section section-line">
        <div className="container stack gap-40">
          <SectionHead eyebrow="Why choose CLC" title="What you get with either platform" size="h2-sm" />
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

      <CtaBand title="Find the right fit for your business" text="A walkthrough of CLC One, a FranchiseX partnership, or both — we will help you choose." to="/contact?interest=Both" />
    </>
  );
}
