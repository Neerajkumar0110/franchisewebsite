import { Network, ShieldCheck, IndianRupee, FileText } from 'lucide-react';
import { Seo, Reveal, Stagger, StaggerItem, SectionHead, BrowserFrame, CheckList, IconTile, ArrowLink, CtaBand, Counter } from '../components/ui';
import { StageStrip, DistrictChart, Timeline } from '../components/blocks';
import { FX_ROLES, FX_FEATURES, FX_DOC_STATES, FX_TENURES, FX_REPORTS, FX_PUBLIC, FX_STEPS, FX_DISTRICT_TOTALS, shotSrc } from '../data/content';
import { PRODUCTS } from '../lib/site';

export default function FranchiseX() {
  return (
    <>
      <Seo
        title="FranchiseX — Franchise & Referral Management"
        path="/franchisex"
        description="FranchiseX lets franchisors, franchisees and collaborators refer candidates to CLC programs and track every referral from first form to admission, fees, EMI and payout."
      />

      <section className="hero">
        <div className="glow" aria-hidden="true" style={{ background: 'radial-gradient(900px 520px at 80% 20%, rgba(45,212,191,.18), transparent 62%), radial-gradient(600px 360px at 8% 90%, rgba(91,140,255,.1), transparent 60%)' }} />
        <div className="container split" style={{ position: 'relative' }}>
          <div className="stack gap-24">
            <Reveal><span className="badge-soft teal"><Network size={15} aria-hidden="true" />FranchiseX</span></Reveal>
            <Reveal delay={0.05}><h1 className="h1 h1-sm">FranchiseX – A Smarter Franchise &amp; Referral Management Ecosystem</h1></Reveal>
            <Reveal delay={0.1}>
              <p className="lead" style={{ maxWidth: 560 }}>
                Franchisors, franchisees and collaborators refer candidates to Career Lab Consulting’s internship and training programs — and follow every referral from the first form to admission, fees and payout.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="row gap-12">
              <ArrowLink to="/contact?interest=FranchiseX" className="btn btn-teal btn-lg">Become a partner</ArrowLink>
              <ArrowLink to={PRODUCTS.franchiseX.url} className="btn btn-ghost btn-lg">Visit the FranchiseX site</ArrowLink>
            </Reveal>
          </div>
          <Reveal delay={0.12}>
            <BrowserFrame src={shotSrc('franchisex-home')} alt="FranchiseX public website home page" label="franchisex.careerlabconsulting.com" glow="teal" eager />
          </Reveal>
        </div>
      </section>

      <section className="section section-line" id="roles">
        <div className="container stack gap-40">
          <SectionHead eyebrow="Role-based access" tone="teal" title="Five roles, each with its own view" lead="Partners see only their own referrals and network. CLC’s admins see everything and set the rules." />
          <Stagger className="grid-auto ac-grid" style={{ '--min': '210px' }}>
            {FX_ROLES.map((r) => (
              <StaggerItem key={r.title} className={`card hover-lift${r.tone === 'teal' ? ' teal' : ''} stack gap-12`}>
                <IconTile icon={r.icon} tone={r.tone} />
                <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: r.tone === 'teal' ? '#5eead4' : '#9dbbff' }}>{r.kind}</span>
                <h3 className="card-title" style={{ fontSize: 18 }}>{r.title}</h3>
                <p className="card-text">{r.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section section-line section-tint-teal" id="referrals">
        <div className="container stack gap-40">
          <SectionHead eyebrow="Candidate referrals" tone="teal" title="Every referral, tracked stage by stage" lead="A referral moves through the same stages for everyone, with a timeline of who changed what and when." />
          <StageStrip />
          <p className="small" style={{ margin: 0 }}>
            A referral can also be marked <strong style={{ color: 'var(--orange)', fontWeight: 600 }}>Rejected</strong> at review, with the reason recorded.
          </p>
          <div className="grid-auto" style={{ '--min': '360px', '--gap': '22px' }}>
            <Reveal><BrowserFrame src={shotSrc('fx-become')} alt="FranchiseX investor application form" label="Become a franchise investor — real screen" /></Reveal>
            <Reveal delay={0.08}><BrowserFrame src={shotSrc('fx-listbrand')} alt="FranchiseX franchisor registration form" label="List your franchise brand — real screen" /></Reveal>
          </div>
        </div>
      </section>

      <section className="section" id="districts">
        <div className="container split">
          <Reveal className="stack gap-20">
            <p className="eyebrow teal">States &amp; districts</p>
            <h2 className="h2">Territory, district by district</h2>
            <p className="lead">Franchisors hold states and districts; franchisees run districts under them. A PIN code fills in city and state on sign-up, and reports show conversion for every district.</p>
            <div className="row gap-12">
              <div className="card ac-card ac-c4" style={{ padding: '18px 22px', borderColor: 'rgba(94,234,212,.25)', background: 'rgba(45,212,191,.06)' }}>
                <b style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: 32, lineHeight: 1.1 }}><Counter value={FX_DISTRICT_TOTALS.states} /></b>
                <span className="small">States and union territories</span>
              </div>
              <div className="card ac-card ac-c6" style={{ padding: '18px 22px', borderColor: 'rgba(94,234,212,.25)', background: 'rgba(45,212,191,.06)' }}>
                <b style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: 32, lineHeight: 1.1 }}><Counter value={FX_DISTRICT_TOTALS.districts} /></b>
                <span className="small">Districts in the allocation list</span>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}><DistrictChart /></Reveal>
        </div>
      </section>

      <section className="section section-line" id="documents">
        <div className="container grid-auto" style={{ '--min': '480px', '--gap': '24px' }}>
          <Reveal className="card card-pad-lg hover-lift teal ac-card ac-c2 stack gap-16">
            <IconTile icon={ShieldCheck} tone="teal" size="lg" />
            <h3 className="h3" style={{ fontSize: 26 }}>Documents &amp; verification</h3>
            <p className="body">Each candidate’s documents are uploaded, checked and marked Verified or Rejected with a reason. Identity and bank details are stored encrypted and shown masked.</p>
            <div className="row gap-8">
              {FX_DOC_STATES.map(([t, c]) => <span key={t} className={`pill ${c}`}>{t}</span>)}
            </div>
          </Reveal>
          <Reveal delay={0.08} className="card card-pad-lg hover-lift teal ac-card ac-c3 stack gap-16">
            <IconTile icon={IndianRupee} tone="teal" size="lg" />
            <h3 className="h3" style={{ fontSize: 26 }}>Fees, EMI &amp; payouts</h3>
            <p className="body">Fees are tracked per candidate with EMI plans: no-cost EMI up to a set number of months, reducing interest beyond it. Collaborators earn a set amount per admission, paid on a fixed day each month.</p>
            <div className="row gap-8">
              <span className="small" style={{ marginRight: 4 }}>EMI tenures offered</span>
              {FX_TENURES.map((t) => <span key={t} className="pill" style={{ border: '1px solid rgba(94,234,212,.3)', color: '#ccfbf1' }}>{t} months</span>)}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" id="reports">
        <div className="container split">
          <Reveal><BrowserFrame src={shotSrc('fx-contact')} alt="FranchiseX contact and consultation page" label="Consultation & contact — real screen" /></Reveal>
          <Reveal delay={0.08} className="stack gap-20">
            <p className="eyebrow teal">Reports &amp; analytics</p>
            <h2 className="h2 h2-sm">Numbers that follow your role</h2>
            <p className="body" style={{ fontSize: 16.5 }}>Referrals against admissions month by month, where referrals come from, franchisor and franchisee performance, and conversion by district — each partner sees their own slice.</p>
            <div className="stack gap-8">
              <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-2)' }}>Saved CSV reports</span>
              {FX_REPORTS.map((r) => (
                <span key={r} className="row gap-8" style={{ fontSize: 14.5, color: '#d3dbea', flexWrap: 'nowrap' }}>
                  <FileText size={16} color="#5eead4" aria-hidden="true" style={{ flex: 'none' }} />{r}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-line">
        <div className="container stack gap-40">
          <SectionHead eyebrow="Everything in FranchiseX" tone="teal" title="The complete feature set" size="h2-sm" />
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

      <section className="section section-line">
        <div className="container grid-auto" style={{ '--min': '480px', '--gap': '24px', alignItems: 'start' }}>
          <Reveal className="card card-pad-lg ac-card ac-c1 stack gap-24">
            <h2 className="h3">The partner journey</h2>
            <Timeline steps={FX_STEPS} tone="teal" />
          </Reveal>
          <div className="stack gap-24">
            <Reveal className="card card-pad-lg ac-card ac-c5 stack gap-16">
              <h2 className="h3">On the public FranchiseX website</h2>
              <CheckList items={FX_PUBLIC} tone="teal" />
            </Reveal>
            <Reveal delay={0.08} className="card card-pad-lg ac-card ac-c7 stack gap-16">
              <h2 className="h3">Live today vs. being finalised</h2>
              <div className="row gap-12" style={{ alignItems: 'flex-start', flexWrap: 'nowrap' }}>
                <span className="pill teal" style={{ flex: 'none' }}>Live</span>
                <span style={{ fontSize: 14.5, lineHeight: 1.6, color: '#d3dbea' }}>Partner accounts, referrals, documents, fees &amp; EMI, districts, reports and the owner view in CLC One.</span>
              </div>
              <div className="row gap-12" style={{ alignItems: 'flex-start', flexWrap: 'nowrap' }}>
                <span className="pill amber" style={{ flex: 'none' }}>Finalising</span>
                <span style={{ fontSize: 14.5, lineHeight: 1.6, color: '#d3dbea' }}>Franchisor and franchisee commission rates — the setting exists, and CLC finance is confirming the percentages.</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand tone="teal" title="Grow with Career Lab Consulting" text="Interested in a district, a franchise or referring candidates? Tell us where you are and we will take it from there." to="/contact?interest=FranchiseX" label="Become a partner" />
    </>
  );
}
