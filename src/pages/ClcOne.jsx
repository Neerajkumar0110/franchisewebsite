import { LayoutDashboard } from 'lucide-react';
import { Seo, Reveal, Stagger, StaggerItem, SectionHead, BrowserFrame, CheckList, IconTile, ArrowLink, CtaBand } from '../components/ui';
import { ILLUSTRATIONS, ModuleGrid, Timeline } from '../components/blocks';
import { CLC_DEEP, CLC_MORE, CLC_STEPS, shotSrc } from '../data/content';

function FeatureVisual({ f }) {
  if (f.visual === 'screenshot') {
    return <BrowserFrame src={shotSrc(f.shot)} alt={`${f.label} — real CLC One screen`} label={`${f.label} — real screen`} />;
  }
  const V = ILLUSTRATIONS[f.visual];
  return <V />;
}

export default function ClcOne() {
  return (
    <>
      <Seo
        title="CLC One — Intelligent CRM & Business Management"
        path="/clc-one"
        description="CLC One brings leads, cloud calling, WhatsApp, live classes, attendance, tasks, tickets and role-based access into one platform for every department."
      />

      <section className="hero">
        <div className="glow" aria-hidden="true" style={{ background: 'radial-gradient(900px 520px at 78% 20%, rgba(91,140,255,.22), transparent 62%)' }} />
        <div className="container split" style={{ position: 'relative' }}>
          <div className="stack gap-24">
            <Reveal><span className="badge-soft"><LayoutDashboard size={15} aria-hidden="true" />CLC One</span></Reveal>
            <Reveal delay={0.05}><h1 className="h1 h1-sm">CLC One – Intelligent CRM &amp; Business Management</h1></Reveal>
            <Reveal delay={0.1}>
              <p className="lead" style={{ maxWidth: 560 }}>
                Leads, calls, WhatsApp, live classes, attendance, tasks and tickets — run by every department of Career Lab Consulting from one platform, with access set by role.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="row gap-12">
              <ArrowLink to="/contact?interest=CLC%20One" className="btn btn-primary btn-lg">Book a walkthrough</ArrowLink>
              <a href="#modules" className="btn btn-ghost btn-lg">Explore the modules</a>
            </Reveal>
          </div>
          <Reveal delay={0.12}><ModuleGrid items={CLC_DEEP} /></Reveal>
        </div>
      </section>

      <nav id="modules" aria-label="CLC One modules" style={{ padding: '0 0 24px' }}>
        <div className="container row gap-8" style={{ justifyContent: 'center' }}>
          {CLC_DEEP.map((f) => (
            <a key={f.id} href={`#${f.id}`} className="chip" style={{ padding: '10px 16px', fontSize: 14 }}>
              <f.icon size={16} color="#9dbbff" aria-hidden="true" />
              {f.label}
            </a>
          ))}
        </div>
      </nav>

      {CLC_DEEP.map((f, i) => (
        <section key={f.id} id={f.id} className={`section${i % 2 ? ' section-tint-soft' : ''}`} style={{ paddingBlock: 'clamp(56px, 7vw, 88px)' }}>
          <div className="container split" style={{ direction: i % 2 ? 'rtl' : 'ltr' }}>
            <Reveal className="stack gap-20" style={{ direction: 'ltr' }}>
              <p className="eyebrow">{String(i + 1).padStart(2, '0')} · {f.label}</p>
              <h2 className="h2 h2-sm">{f.title}</h2>
              <p className="body" style={{ fontSize: 16.5 }}>{f.text}</p>
              <div className="stack gap-12">
                <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-2)', letterSpacing: '.04em', textTransform: 'uppercase' }}>Key capabilities</span>
                <CheckList items={f.caps} />
              </div>
              <div className="stack gap-8" style={{ paddingTop: 4 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-2)', letterSpacing: '.04em', textTransform: 'uppercase' }}>Why it matters</span>
                <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--muted)', fontSize: 14.5, lineHeight: 1.7 }}>
                  {f.benefits.map((b) => <li key={b}>{b}</li>)}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.1} style={{ direction: 'ltr' }}>
              <FeatureVisual f={f} />
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section">
        <div className="container stack gap-32">
          <SectionHead eyebrow="Also in CLC One" title="The rest of the toolkit" size="h2-sm" />
          <Stagger className="grid-auto" style={{ '--min': '280px' }}>
            {CLC_MORE.map((m) => (
              <StaggerItem key={m.title} className="card hover-lift row gap-16" style={{ alignItems: 'flex-start', flexWrap: 'nowrap' }}>
                <IconTile icon={m.icon} />
                <span className="stack" style={{ gap: 6 }}>
                  <h3 className="card-title" style={{ fontSize: 16 }}>{m.title}</h3>
                  <p className="card-text">{m.text}</p>
                </span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section section-line">
        <div className="container split" style={{ alignItems: 'start' }}>
          <SectionHead eyebrow="How it works" title="From setup to reporting in six steps" lead="The same order every CLC team follows, from the first login to the monthly review." />
          <Reveal className="card card-pad-lg"><Timeline steps={CLC_STEPS} /></Reveal>
        </div>
      </section>

      <CtaBand title="See CLC One with your own workflow" text="Tell us how your team works today and we will walk you through the modules that fit." to="/contact?interest=CLC%20One" label="Book a walkthrough" />
    </>
  );
}
