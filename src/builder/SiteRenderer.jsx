import { useMemo, useState } from 'react';
import {
  Star, CircleCheck, ShieldCheck, Zap, Heart, Award, Clock, Users, Truck, Wrench, Leaf, Sparkles, Phone, Mail, MapPin, Camera, BookOpen, Briefcase, House, Smile, Target, TrendingUp, Gift, Coffee,
  GripVertical, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Copy, Trash2, Eye, EyeOff, Plus, Quote, ImagePlus,
} from 'lucide-react';
import { BrandIcon } from '../components/BrandIcons';
import { CARD_SECTIONS, FONTS, SECTION_INFO, telLink, waLink } from './model';
import { endDrag, getDrag, sideOf, startDrag } from './dnd';
import './site.css';

export const ICONS = { star: Star, check: CircleCheck, shield: ShieldCheck, zap: Zap, heart: Heart, award: Award, clock: Clock, users: Users, truck: Truck, wrench: Wrench, leaf: Leaf, sparkles: Sparkles, phone: Phone, mail: Mail, map: MapPin, camera: Camera, book: BookOpen, briefcase: Briefcase, home: House, smile: Smile, target: Target, trending: TrendingUp, gift: Gift, coffee: Coffee };

// readable text on top of a brand colour
export function onColor(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || '');
  if (!m) return '#ffffff';
  const n = parseInt(m[1], 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const L = 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
  return L > 0.45 ? '#0b1220' : '#ffffff';
}

const anchorIds = (sections) => {
  const seen = new Set();
  const ids = {};
  for (const s of sections) {
    ids[s.id] = seen.has(s.type) ? `${s.type}-${s.id}` : s.type;
    seen.add(s.type);
  }
  return ids;
};

const NAV_LABEL = { about: 'About', services: 'Services', features: 'Why us', gallery: 'Gallery', team: 'Team', testimonials: 'Reviews', pricing: 'Pricing', faq: 'FAQ', contact: 'Contact' };

function Initials({ text }) {
  const t = String(text || '?').trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
  return <span className="gs-initials" aria-hidden="true">{t || '?'}</span>;
}

function Btn({ href, children, variant = 'primary' }) {
  if (!children) return null;
  const ext = /^https?:/i.test(href || '');
  return (
    <a className={`gs-btn gs-btn-${variant}`} href={href || '#contact'} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
    </a>
  );
}

// ---------- one card ----------
function Card({ type, it }) {
  const Icon = ICONS[it.icon];
  if (type === 'stats')
    return (
      <div className="gs-stat">
        <b>{it.value}</b>
        <span>{it.title}</span>
      </div>
    );
  if (type === 'gallery')
    return (
      <figure className="gs-photo">
        {it.image ? <img src={it.image} alt={it.title || ''} loading="lazy" /> : <div className="gs-photo-empty"><ImagePlus size={28} aria-hidden="true" /><span>Add a photo</span></div>}
        {it.title && <figcaption>{it.title}</figcaption>}
      </figure>
    );
  if (type === 'team')
    return (
      <div className="gs-card gs-team">
        {it.image ? <img className="gs-avatar" src={it.image} alt={it.title || ''} loading="lazy" /> : <Initials text={it.title} />}
        <h3>{it.title}</h3>
        {it.meta && <p className="gs-meta">{it.meta}</p>}
        {it.text && <p>{it.text}</p>}
      </div>
    );
  if (type === 'testimonials')
    return (
      <div className="gs-card gs-quote">
        <Quote size={22} className="gs-quote-mark" aria-hidden="true" />
        <p>{it.text}</p>
        <div className="gs-quote-by">
          {it.image ? <img className="gs-avatar sm" src={it.image} alt="" loading="lazy" /> : <Initials text={it.title} />}
          <span>
            <b>{it.title}</b>
            {it.meta && <small>{it.meta}</small>}
          </span>
        </div>
      </div>
    );
  if (type === 'pricing')
    return (
      <div className={`gs-card gs-price${it.meta ? ' featured' : ''}`}>
        {it.meta && <span className="gs-badge">{it.meta}</span>}
        <h3>{it.title}</h3>
        <div className="gs-price-value">{it.value}</div>
        <ul>
          {String(it.text || '')
            .split('\n')
            .map((l) => l.trim())
            .filter(Boolean)
            .map((l, i) => (
              <li key={i}><CircleCheck size={16} aria-hidden="true" /> {l}</li>
            ))}
        </ul>
        <Btn href={it.link || '#contact'} variant={it.meta ? 'primary' : 'ghost'}>Get started</Btn>
      </div>
    );
  if (type === 'faq')
    return (
      <details className="gs-faq" open>
        <summary>{it.title}</summary>
        <p>{it.text}</p>
      </details>
    );
  // services / features (and any card dropped somewhere that shows icon cards)
  return (
    <div className={`gs-card gs-feature${type === 'features' ? ' plain' : ''}`}>
      {it.image && <img className="gs-card-img" src={it.image} alt="" loading="lazy" />}
      {Icon && !it.image && (
        <span className="gs-icon" aria-hidden="true">
          <Icon size={22} strokeWidth={1.9} />
        </span>
      )}
      <h3>{it.title}</h3>
      {it.text && <p>{it.text}</p>}
    </div>
  );
}

// ---------- the parts of a section that are not cards ----------
function SectionBody({ s, profile, children }) {
  const head = (s.heading || s.subheading) && (
    <div className="gs-head">
      {s.heading && <h2>{s.heading}</h2>}
      {s.subheading && <p>{s.subheading}</p>}
    </div>
  );
  if (s.type === 'hero')
    return (
      <div className={`gs-hero${s.image ? ' has-img' : ''} ${s.layout === 'center' || s.image ? 'center' : ''}`} style={s.image ? { backgroundImage: `linear-gradient(rgba(5,10,20,.62), rgba(5,10,20,.62)), url("${s.image}")` } : undefined}>
        <div className="gs-wrap gs-hero-inner">
          <h1>{s.heading}</h1>
          {s.subheading && <p>{s.subheading}</p>}
          <div className="gs-actions">
            <Btn href={s.ctaLink}>{s.ctaText}</Btn>
            <Btn href={s.cta2Link} variant="ghost">{s.cta2Text}</Btn>
          </div>
        </div>
      </div>
    );
  if (s.type === 'about')
    return (
      <div className={`gs-wrap gs-split${s.layout === 'left' ? ' img-left' : ''}${s.image ? '' : ' no-img'}`}>
        <div>
          {s.heading && <h2>{s.heading}</h2>}
          {String(s.text || '')
            .split(/\n{1,}/)
            .filter(Boolean)
            .map((para, i) => (
              <p key={i}>{para}</p>
            ))}
        </div>
        {s.image && <img className="gs-split-img" src={s.image} alt="" loading="lazy" />}
      </div>
    );
  if (s.type === 'cta')
    return (
      <div className="gs-wrap gs-cta">
        <div>
          <h2>{s.heading}</h2>
          {s.subheading && <p>{s.subheading}</p>}
        </div>
        <Btn href={s.ctaLink} variant="light">{s.ctaText}</Btn>
      </div>
    );
  if (s.type === 'contact') {
    const p = profile;
    const map = p.address || p.city ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([p.businessName, p.address, p.city].filter(Boolean).join(', '))}` : '';
    return (
      <div className="gs-wrap">
        {head}
        <div className="gs-contact">
          {p.phone && (
            <a className="gs-card gs-contact-item" href={telLink(p.phone)}>
              <Phone size={20} aria-hidden="true" /> <span><small>Call</small><b>{p.phone}</b></span>
            </a>
          )}
          {p.whatsapp && (
            <a className="gs-card gs-contact-item" href={waLink(p.whatsapp)} target="_blank" rel="noopener noreferrer">
              <BrandIcon name="whatsapp" size={20} /> <span><small>WhatsApp</small><b>{p.whatsapp}</b></span>
            </a>
          )}
          {p.email && (
            <a className="gs-card gs-contact-item" href={`mailto:${p.email}`}>
              <Mail size={20} aria-hidden="true" /> <span><small>Email</small><b>{p.email}</b></span>
            </a>
          )}
          {(p.address || p.city) && (
            <a className="gs-card gs-contact-item" href={map} target="_blank" rel="noopener noreferrer">
              <MapPin size={20} aria-hidden="true" /> <span><small>Visit us</small><b>{[p.address, p.city].filter(Boolean).join(', ')}</b></span>
            </a>
          )}
        </div>
      </div>
    );
  }
  // card sections
  return (
    <div className="gs-wrap">
      {head}
      {children}
    </div>
  );
}

// ---------- the whole site ----------
export default function SiteRenderer({ profile, site, editing = false, selected = null, onSelect, ops = {}, device = 'desktop' }) {
  const [drop, setDrop] = useState(null);
  const p = profile || {};
  const sections = site?.sections || [];
  const shown = editing ? sections : sections.filter((s) => !s.hidden);
  const ids = useMemo(() => anchorIds(shown), [shown]);
  const primary = p.colors?.primary || '#2563eb';
  const accent = p.colors?.accent || '#f59e0b';
  const font = FONTS[p.font] || FONTS.modern;
  const style = { '--p': primary, '--p-on': onColor(primary), '--a': accent, '--a-on': onColor(accent), '--gs-font': font.css, '--gs-head': font.head };
  const nav = shown.filter((s) => !s.hidden && NAV_LABEL[s.type]).filter((s, i, arr) => arr.findIndex((x) => x.type === s.type) === i).slice(0, 6);
  const socials = Object.entries(p.socials || {}).filter(([, v]) => v);
  const year = new Date().getFullYear();

  // ----- drag and drop (editing only) -----
  const clear = () => setDrop(null);
  const overSection = (e, s, idx) => {
    const d = getDrag();
    if (!d) return;
    if (d.kind === 'section' || d.kind === 'new') {
      e.preventDefault();
      const side = sideOf(e, e.currentTarget, 'y');
      if (!drop || drop.sid !== s.id || drop.side !== side || drop.iid) setDrop({ sid: s.id, side, idx });
    } else if (d.kind === 'item' && CARD_SECTIONS.includes(s.type)) {
      e.preventDefault();
      if (!drop || drop.sid !== s.id || !drop.end) setDrop({ sid: s.id, end: true });
    }
  };
  const dropSection = (e, s, idx) => {
    const d = getDrag();
    if (!d) return;
    e.preventDefault();
    if (d.kind === 'item' && CARD_SECTIONS.includes(s.type)) ops.moveItem?.(d.sid, d.iid, s.id, s.items.length);
    else if (d.kind === 'section' || d.kind === 'new') {
      const at = idx + (sideOf(e, e.currentTarget, 'y') === 'after' ? 1 : 0);
      if (d.kind === 'section') ops.moveSection?.(d.sid, at);
      else ops.insertSection?.(d.type, at);
    }
    endDrag();
    clear();
  };
  const overItem = (e, s, it, axis) => {
    const d = getDrag();
    if (!d || d.kind !== 'item') return;
    e.preventDefault();
    e.stopPropagation();
    const side = sideOf(e, e.currentTarget, axis);
    if (!drop || drop.iid !== it.id || drop.side !== side) setDrop({ sid: s.id, iid: it.id, side });
  };
  const dropItem = (e, s, idx, axis) => {
    const d = getDrag();
    if (!d || d.kind !== 'item') return;
    e.preventDefault();
    e.stopPropagation();
    const at = idx + (sideOf(e, e.currentTarget, axis) === 'after' ? 1 : 0);
    ops.moveItem?.(d.sid, d.iid, s.id, at);
    endDrag();
    clear();
  };

  const cardsOf = (s) => {
    const axis = s.type === 'faq' ? 'y' : 'x';
    const cls = `gs-grid gs-grid-${s.type}${s.items.length ? '' : ' empty'}`;
    return (
      <div className={cls}>
        {s.items.map((it, i) => {
          const sel = editing && selected?.iid === it.id;
          if (!editing) return <Card key={it.id} type={s.type} it={it} />;
          const dz = drop && drop.iid === it.id ? ` drop-${drop.side}-${axis}` : '';
          return (
            <div
              key={it.id}
              className={`gs-ed-item${sel ? ' selected' : ''}${dz}`}
              draggable
              onDragStart={(e) => {
                e.stopPropagation();
                startDrag(e, { kind: 'item', sid: s.id, iid: it.id });
              }}
              onDragEnd={() => {
                endDrag();
                clear();
              }}
              onDragOver={(e) => overItem(e, s, it, axis)}
              onDrop={(e) => dropItem(e, s, i, axis)}
              onClick={(e) => {
                e.stopPropagation();
                onSelect?.({ sid: s.id, iid: it.id });
              }}
              title="Drag to move this card — into another section too"
            >
              <Card type={s.type} it={it} />
              {it.sample && <span className="gs-sample">Example — edit me</span>}
              <div className="gs-ed-tools item" onClick={(e) => e.stopPropagation()}>
                <span className="gs-ed-grip" aria-hidden="true"><GripVertical size={14} /></span>
                <button type="button" title="Move left / up" disabled={i === 0} onClick={() => ops.itemAction?.(s.id, it.id, 'prev')}>{axis === 'x' ? <ArrowLeft size={14} /> : <ArrowUp size={14} />}</button>
                <button type="button" title="Move right / down" disabled={i === s.items.length - 1} onClick={() => ops.itemAction?.(s.id, it.id, 'next')}>{axis === 'x' ? <ArrowRight size={14} /> : <ArrowDown size={14} />}</button>
                <button type="button" title="Duplicate card" onClick={() => ops.itemAction?.(s.id, it.id, 'duplicate')}><Copy size={14} /></button>
                <button type="button" title="Delete card" className="danger" onClick={() => ops.itemAction?.(s.id, it.id, 'delete')}><Trash2 size={14} /></button>
              </div>
            </div>
          );
        })}
        {editing && (
          <button type="button" className={`gs-add-card${drop && drop.sid === s.id && drop.end ? ' drop' : ''}`} onClick={(e) => { e.stopPropagation(); ops.addItem?.(s.id); }}>
            <Plus size={18} aria-hidden="true" /> Add card
          </button>
        )}
      </div>
    );
  };

  return (
    <div
      className={`gs gs-${p.theme === 'dark' ? 'dark' : 'light'}${editing ? ' gs-editing' : ''} gs-device-${device}`}
      style={style}
      onClickCapture={editing ? (e) => e.target.closest('a') && e.preventDefault() : undefined}
    >
      <header className="gs-nav">
        <div className="gs-wrap gs-nav-inner">
          <a href="#top" className="gs-brand">
            {p.logo ? <img src={p.logo} alt={p.businessName} /> : <Initials text={p.businessName} />}
            <span>{p.businessName}</span>
          </a>
          <nav className="gs-links" aria-label="Main">
            {nav.map((s) => (
              <a key={s.id} href={`#${ids[s.id]}`}>{NAV_LABEL[s.type]}</a>
            ))}
          </nav>
          {(p.phone || p.whatsapp) && (
            <a className="gs-btn gs-btn-primary sm" href={p.whatsapp ? waLink(p.whatsapp) : telLink(p.phone)} target={p.whatsapp ? '_blank' : undefined} rel="noopener noreferrer">
              {p.whatsapp ? 'WhatsApp us' : 'Call us'}
            </a>
          )}
        </div>
      </header>

      <main id="top">
        {shown.map((s, idx) => {
          const body = (
            <SectionBody s={s} profile={p}>
              {CARD_SECTIONS.includes(s.type) && cardsOf(s)}
            </SectionBody>
          );
          const cls = `gs-sec gs-sec-${s.type} tone-${s.tone || 'plain'}`;
          if (!editing)
            return (
              <section key={s.id} id={ids[s.id]} className={cls}>
                {body}
              </section>
            );
          const sel = selected?.sid === s.id && !selected?.iid;
          const dz = drop && drop.sid === s.id && !drop.iid && !drop.end ? ` drop-${drop.side}` : '';
          return (
            <section
              key={s.id}
              id={ids[s.id]}
              data-sid={s.id}
              className={`${cls} gs-ed-sec${sel ? ' selected' : ''}${s.hidden ? ' is-hidden' : ''}${dz}${drop && drop.sid === s.id && drop.end ? ' drop-into' : ''}`}
              onDragOver={(e) => overSection(e, s, idx)}
              onDragLeave={(e) => !e.currentTarget.contains(e.relatedTarget) && drop?.sid === s.id && clear()}
              onDrop={(e) => dropSection(e, s, idx)}
              onClick={() => onSelect?.({ sid: s.id })}
            >
              <div className="gs-ed-tools sec" onClick={(e) => e.stopPropagation()}>
                <span
                  className="gs-ed-grip handle"
                  draggable
                  onDragStart={(e) => {
                    const el = e.currentTarget.closest('section');
                    if (el && e.dataTransfer.setDragImage) e.dataTransfer.setDragImage(el, 40, 20);
                    startDrag(e, { kind: 'section', sid: s.id });
                  }}
                  onDragEnd={() => {
                    endDrag();
                    clear();
                  }}
                  title="Drag to move this section"
                >
                  <GripVertical size={15} aria-hidden="true" /> {SECTION_INFO[s.type]?.label}
                </span>
                <button type="button" title="Move up" disabled={idx === 0} onClick={() => ops.sectionAction?.(s.id, 'up')}><ArrowUp size={14} /></button>
                <button type="button" title="Move down" disabled={idx === shown.length - 1} onClick={() => ops.sectionAction?.(s.id, 'down')}><ArrowDown size={14} /></button>
                <button type="button" title="Duplicate section" onClick={() => ops.sectionAction?.(s.id, 'duplicate')}><Copy size={14} /></button>
                <button type="button" title={s.hidden ? 'Show section' : 'Hide section'} onClick={() => ops.sectionAction?.(s.id, 'toggle')}>{s.hidden ? <EyeOff size={14} /> : <Eye size={14} />}</button>
                <button type="button" title="Delete section" className="danger" onClick={() => ops.sectionAction?.(s.id, 'delete')}><Trash2 size={14} /></button>
              </div>
              {s.sample && <span className="gs-sample sec">Example text — edit me</span>}
              {body}
            </section>
          );
        })}
        {editing && !shown.length && (
          <div
            className={`gs-empty-drop${drop?.sid === '__end' ? ' drop' : ''}`}
            onDragOver={(e) => {
              if (getDrag()?.kind === 'new') {
                e.preventDefault();
                setDrop({ sid: '__end' });
              }
            }}
            onDrop={(e) => {
              const d = getDrag();
              if (d?.kind === 'new') ops.insertSection?.(d.type, 0);
              endDrag();
              clear();
              e.preventDefault();
            }}
          >
            Drag a section here from the left, or click one to add it.
          </div>
        )}
      </main>

      <footer className="gs-footer">
        <div className="gs-wrap gs-footer-inner">
          <div className="gs-brand">
            {p.logo ? <img src={p.logo} alt="" /> : <Initials text={p.businessName} />}
            <span>{p.businessName}</span>
          </div>
          {socials.length > 0 && (
            <div className="gs-socials">
              {socials.map(([k, v]) => (
                <a key={k} href={v} target="_blank" rel="noopener noreferrer" aria-label={k}>
                  <BrandIcon name={k} size={18} />
                </a>
              ))}
            </div>
          )}
          <small>© {year} {p.businessName}. All rights reserved.</small>
        </div>
      </footer>

      {p.whatsapp && !editing && (
        <a className="gs-wa-float" href={waLink(p.whatsapp)} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
          <BrandIcon name="whatsapp" size={26} />
        </a>
      )}
    </div>
  );
}
