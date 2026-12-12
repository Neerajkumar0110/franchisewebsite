import { motion, useReducedMotion } from 'framer-motion';
import { LayoutDashboard, Phone, MessageCircle, GraduationCap, Clock, BarChart3, PhoneCall, PhoneIncoming, Users, Video, Send } from 'lucide-react';
import { FX_STAGES, FX_TOP_STATES } from '../data/content';
import { StaggerItem, Stagger } from './ui';

/* ---------- illustrative product views (clearly labelled, no fake data) ---------- */
function IllusShell({ active = 0, label, children }) {
  const icons = [LayoutDashboard, Phone, MessageCircle, GraduationCap, Clock, BarChart3];
  return (
    <figure className="illus" style={{ margin: 0 }}>
      <div className="frame glow-blue">
        <div className="frame-bar" aria-hidden="true"><i /><i /><i /></div>
        <div className="illus-body" aria-hidden="true">
          <div className="illus-side">
            {icons.map((I, k) =>
              k === active ? (
                <span key={k} className="on"><I size={17} strokeWidth={1.8} /></span>
              ) : (
                <I key={k} size={17} strokeWidth={1.8} />
              )
            )}
          </div>
          <div className="illus-main">{children}</div>
        </div>
      </div>
      <figcaption className="illus-tag">Illustrative view — not a screenshot</figcaption>
      <span className="sr-only">{label}</span>
    </figure>
  );
}

function GrowBars({ heights }) {
  const reduce = useReducedMotion();
  return (
    <div className="mini-bars">
      {heights.map((h, i) => (
        <motion.span
          key={i}
          style={{ height: h }}
          initial={reduce ? false : { scaleY: 0 }}
          whileInView={reduce ? undefined : { scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.05 * i, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </div>
  );
}

const TILE_COLORS = ['rgba(124,163,255,.7)', 'rgba(94,234,212,.6)', 'rgba(251,191,36,.55)', 'rgba(196,181,253,.6)'];

export function DashboardIllustration() {
  return (
    <IllusShell active={0} label="Illustration of a CLC One sales dashboard with tiles, a weekly calls chart and a lead list.">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 10 }}>
        {['Leads', 'Calls', 'Follow-ups', 'Payments'].map((l, i) => (
          <div key={l} className="tile">
            <small>{l}</small>
            <span className="sk" style={{ width: `${[70, 55, 40, 62][i]}%`, height: 10, background: TILE_COLORS[i] }} />
          </div>
        ))}
      </div>
      <div className="tile" style={{ padding: 16, gap: 12 }}>
        <small style={{ fontWeight: 600, color: '#a3aec4', fontSize: 12 }}>Calls this week</small>
        <GrowBars heights={['42%', '64%', '50%', '82%', '70%', '90%', '58%']} />
      </div>
      <div className="stack gap-8">
        {[['rgba(124,163,255,.5)', 70, 'New lead'], ['rgba(94,234,212,.45)', 55, 'Follow-up'], ['rgba(251,191,36,.45)', 62, 'Converted']].map(([c, w, s]) => (
          <div key={s} className="mini-row">
            <span className="avatar-dot" style={{ background: c }} />
            <span className="sk" style={{ width: `${w}%` }} />
            <span className="pill blue" style={{ fontWeight: 600 }}>{s}</span>
          </div>
        ))}
      </div>
    </IllusShell>
  );
}

export function CallingIllustration() {
  return (
    <IllusShell active={1} label="Illustration of the CLC One agent screen: an active call card, a dial queue and call controls.">
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 1fr)', gap: 12 }}>
        <div className="tile" style={{ padding: 16, gap: 14, alignItems: 'center', textAlign: 'center' }}>
          <span style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(45,212,191,.16)', color: '#5eead4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><PhoneCall size={24} /></span>
          <small style={{ color: '#c3ccdd', fontSize: 12.5, fontWeight: 600 }}>On call</small>
          <span className="sk" style={{ width: '60%' }} />
          <span className="sk dim" style={{ width: '40%' }} />
          <div style={{ display: 'flex', gap: 8 }}>
            {['#3b4660', '#3b4660', 'rgba(239,68,68,.6)'].map((c, i) => <span key={i} style={{ width: 34, height: 34, borderRadius: '50%', background: c }} />)}
          </div>
        </div>
        <div className="stack gap-8">
          <small style={{ fontSize: 11.5, color: '#8e9ab2', fontWeight: 600 }}>Dial queue</small>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="mini-row" style={{ gridTemplateColumns: '22px minmax(0,1fr)' }}>
              <PhoneIncoming size={15} color="#7ca3ff" />
              <span className="sk" style={{ width: `${[80, 62, 70, 50][i]}%` }} />
            </div>
          ))}
        </div>
      </div>
      <div className="tile" style={{ padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <Users size={18} color="#9dbbff" />
        <span className="sk" style={{ flex: 1 }} />
        <span className="pill teal">Agent free</span>
      </div>
    </IllusShell>
  );
}

export function InboxIllustration() {
  return (
    <IllusShell active={2} label="Illustration of the CLC One WhatsApp inbox: a conversation list and a chat thread.">
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, .9fr) minmax(0, 1.3fr)', gap: 12, minHeight: 300 }}>
        <div className="stack gap-8">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="mini-row" style={{ gridTemplateColumns: '24px minmax(0,1fr)', background: i === 0 ? 'rgba(91,140,255,.1)' : undefined }}>
              <span className="avatar-dot" style={{ background: ['rgba(124,163,255,.5)', 'rgba(94,234,212,.45)', 'rgba(251,191,36,.45)', 'rgba(196,181,253,.5)', 'rgba(148,163,184,.4)'][i] }} />
              <span className="stack gap-8"><span className="sk" style={{ width: '70%' }} /><span className="sk dim" style={{ width: '90%' }} /></span>
            </div>
          ))}
        </div>
        <div className="tile" style={{ padding: 14, gap: 10, justifyContent: 'flex-end' }}>
          <span style={{ alignSelf: 'flex-start', width: '62%', height: 34, borderRadius: '12px 12px 12px 4px', background: 'rgba(148,163,184,.14)' }} />
          <span style={{ alignSelf: 'flex-end', width: '70%', height: 46, borderRadius: '12px 12px 4px 12px', background: 'rgba(45,212,191,.22)' }} />
          <span style={{ alignSelf: 'flex-start', width: '48%', height: 30, borderRadius: '12px 12px 12px 4px', background: 'rgba(148,163,184,.14)' }} />
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 6 }}>
            <span className="sk dim" style={{ flex: 1, height: 30, borderRadius: 999 }} />
            <span style={{ width: 30, height: 30, borderRadius: '50%', background: 'rgba(45,212,191,.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#5eead4' }}><Send size={14} /></span>
          </div>
        </div>
      </div>
    </IllusShell>
  );
}

export function LmsIllustration() {
  return (
    <IllusShell active={3} label="Illustration of the CLC One learner panel: a live class tile, curriculum progress and upcoming items.">
      <div className="tile" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ aspectRatio: '16 / 7', background: 'linear-gradient(135deg, rgba(91,140,255,.25), rgba(45,212,191,.18))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#eaf0fa' }}>
          <Video size={30} strokeWidth={1.6} />
        </div>
        <div style={{ padding: 12, display: 'flex', alignItems: 'center', gap: 10 }}>
          <span className="pill teal">Live</span>
          <span className="sk" style={{ flex: 1 }} />
        </div>
      </div>
      <div className="tile" style={{ gap: 10 }}>
        <small style={{ fontWeight: 600, color: '#a3aec4', fontSize: 12 }}>Curriculum progress</small>
        <span style={{ height: 10, borderRadius: 999, background: 'rgba(148,163,184,.14)', overflow: 'hidden' }}>
          <span style={{ display: 'block', width: '58%', height: '100%', background: 'linear-gradient(90deg, #5b8cff, #2dd4bf)' }} />
        </span>
      </div>
      <div className="stack gap-8">
        {[0, 1].map((i) => (
          <div key={i} className="mini-row" style={{ gridTemplateColumns: '24px minmax(0,1fr) auto' }}>
            <GraduationCap size={17} color="#9dbbff" />
            <span className="sk" style={{ width: `${[66, 52][i]}%` }} />
            <span className="pill gray">{['Project', 'Assessment'][i]}</span>
          </div>
        ))}
      </div>
    </IllusShell>
  );
}

/* CLC One hero: the six module areas as floating tiles (no product data shown) */
export function ModuleGrid({ items }) {
  const reduce = useReducedMotion();
  return (
    <div className="module-grid">
      {items.map((m, i) => (
        <motion.a
          key={m.id}
          href={`#${m.id}`}
          className="module-tile hover-lift"
          style={{ color: 'var(--text)' }}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, y: [0, i % 2 ? -6 : 6, 0] }}
          transition={reduce ? { duration: 0.3 } : { opacity: { duration: 0.5, delay: i * 0.07 }, y: { duration: 7, delay: i * 0.4, repeat: Infinity, ease: 'easeInOut' } }}
        >
          <span className="icon-tile" aria-hidden="true"><m.icon size={21} strokeWidth={1.8} /></span>
          <b>{m.label}</b>
        </motion.a>
      ))}
    </div>
  );
}

export const ILLUSTRATIONS ={ dashboard: DashboardIllustration, calling: CallingIllustration, inbox: InboxIllustration, lms: LmsIllustration };

/* ---------- timeline with a line that draws as it scrolls in ---------- */
export function Timeline({ steps, tone }) {
  const reduce = useReducedMotion();
  return (
    <ol className={`timeline${tone === 'teal' ? ' teal' : ''}`}>
      {steps.map(([t, d], i) => (
        <motion.li
          key={t}
          className="tl-item"
          initial={reduce ? { opacity: 0 } : { opacity: 0, x: -10 }}
          whileInView={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '0px 0px -40px 0px' }}
          transition={{ duration: 0.45, delay: i * 0.05 }}
        >
          <span className="tl-rail" aria-hidden="true">
            <span className="tl-num">{i + 1}</span>
            <span className="tl-line">
              <motion.i initial={reduce ? false : { scaleY: 0 }} whileInView={reduce ? undefined : { scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 + i * 0.05 }} />
            </span>
          </span>
          <span className="tl-body">
            <b>{t}</b>
            <span>{d}</span>
          </span>
        </motion.li>
      ))}
    </ol>
  );
}

/* ---------- FranchiseX referral stages ---------- */
export function StageStrip() {
  return (
    <Stagger as="ol" className="stages">
      {FX_STAGES.map(([t, d], i) => (
        <StaggerItem as="li" key={t} className={`stage${i === FX_STAGES.length - 1 ? ' final' : ''}`}>
          <span className="stage-top" aria-hidden="true">
            <span className="stage-num">{i + 1}</span>
            <span className="stage-line" />
          </span>
          <b>{t}</b>
          <span>{d}</span>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

/* ---------- districts per state (real data from FranchiseX) ---------- */
export function DistrictChart() {
  const reduce = useReducedMotion();
  const max = FX_TOP_STATES[0][1];
  return (
    <figure className="card card-pad-lg" style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <figcaption style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
        <b style={{ fontSize: 15 }}>Districts per state — largest eight</b>
        <span className="small" style={{ fontSize: 12 }}>From FranchiseX’s district list</span>
      </figcaption>
      <div className="bars" role="list">
        {FX_TOP_STATES.map(([s, n], i) => (
          <div key={s} className="bar-row" role="listitem" aria-label={`${s}: ${n} districts`}>
            <span>{s}</span>
            <span className="bar-track" aria-hidden="true">
              <motion.span
                className="bar-fill"
                style={{ display: 'block', width: `${(n / max) * 100}%` }}
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={reduce ? undefined : { scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              />
            </span>
            <span aria-hidden="true">{n}</span>
          </div>
        ))}
      </div>
    </figure>
  );
}

/* ---------- product comparison ---------- */
export function ComparisonTable({ rows }) {
  return (
    <div className="table-wrap" role="region" aria-label="CLC One and FranchiseX compared" tabIndex={0}>
      <table className="cmp">
        <caption className="sr-only">How CLC One and FranchiseX differ</caption>
        <thead>
          <tr>
            <th scope="col" style={{ width: '22%' }}><span className="sr-only">Aspect</span></th>
            <th scope="col" className="col-blue" style={{ width: '39%' }}><span className="cmp-head"><span className="dot blue" aria-hidden="true" />CLC One</span></th>
            <th scope="col" className="col-teal" style={{ width: '39%' }}><span className="cmp-head"><span className="dot teal" aria-hidden="true" />FranchiseX</span></th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([k, a, b]) => (
            <tr key={k}>
              <th scope="row">{k}</th>
              <td className="col-blue">{a}</td>
              <td className="col-teal">{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
