import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, CircleCheck } from 'lucide-react';
import { SITE_URL } from '../lib/site';

/* Per-page SEO: updates the tags index.html already has (so crawlers without
   JavaScript still get the defaults) instead of adding duplicates. */
function setTag(selector, create, attr, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(create.tag);
    Object.entries(create.attrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}
export function Seo({ title, description, path = '/', noindex = false }) {
  const full = title ? `${title} | Career Lab Consulting` : 'Career Lab Consulting — CLC One & FranchiseX';
  const url = `${SITE_URL}${path}`;
  useEffect(() => {
    document.title = full;
    const meta = (key, value, prop = false) => setTag(`meta[${prop ? 'property' : 'name'}="${key}"]`, { tag: 'meta', attrs: { [prop ? 'property' : 'name']: key } }, 'content', value);
    meta('description', description);
    meta('og:title', full, true);
    meta('og:description', description, true);
    meta('og:url', url, true);
    meta('twitter:title', full);
    meta('twitter:description', description);
    meta('robots', noindex ? 'noindex' : 'index, follow');
    setTag('link[rel="canonical"]', { tag: 'link', attrs: { rel: 'canonical' } }, 'href', url);
  }, [full, description, url, noindex]);
  return null;
}

/* Scroll reveal: fade + slide up once. Reduced motion → no movement. */
export function Reveal({ children, delay = 0, y = 24, as = 'div', className, style, ...rest }) {
  const reduce = useReducedMotion();
  const M = motion[as] || motion.div;
  return (
    <M
      className={className}
      style={style}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: reduce ? 0.2 : 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </M>
  );
}

/* Staggered children (cards in a grid). */
const staggerParent = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
export function Stagger({ children, className, style, as = 'div' }) {
  const M = motion[as] || motion.div;
  return (
    <M className={className} style={style} variants={staggerParent} initial="hidden" whileInView="show" viewport={{ once: true, margin: '0px 0px -60px 0px' }}>
      {children}
    </M>
  );
}
export function StaggerItem({ children, className, style, as = 'div', ...rest }) {
  const reduce = useReducedMotion();
  const M = motion[as] || motion.div;
  const variants = reduce
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.2 } } }
    : { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } } };
  return (
    <M className={className} style={style} variants={variants} {...rest}>
      {children}
    </M>
  );
}

/* Count-up for verified static figures only. */
export function Counter({ value, duration = 1.2 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -40px 0px' });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? value : 0);
  useEffect(() => {
    if (!inView || reduce) {
      if (reduce) setN(value);
      return undefined;
    }
    let raf;
    const start = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - start) / (duration * 1000));
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, value, duration]);
  return (
    <span ref={ref} aria-label={String(value)}>
      {n.toLocaleString('en-IN')}
    </span>
  );
}

export function SectionHead({ eyebrow, title, lead, tone, center, as: H = 'h2', size = 'h2', children }) {
  return (
    <Reveal className={`section-head${center ? ' center' : ''}`}>
      {eyebrow && <p className={`eyebrow${tone ? ` ${tone}` : ''}`}>{eyebrow}</p>}
      <H className={size === 'h2' ? 'h2' : `h2 ${size}`}>{title}</H>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </Reveal>
  );
}

export function BrowserFrame({ src, alt, label, glow, eager = false, position = 'top', children }) {
  return (
    <div className={`frame zoom${glow ? ` glow-${glow}` : ''}`}>
      <div className="frame-bar" aria-hidden="true">
        <i /><i /><i />
        {label && <span>{label}</span>}
      </div>
      {children || (
        <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" width="1440" height="900" style={{ objectPosition: position }} />
      )}
    </div>
  );
}

export function CheckList({ items, tone }) {
  return (
    <ul className={`check-list${tone ? ` ${tone}` : ''}`}>
      {items.map((t) => (
        <li key={t}>
          <CircleCheck size={18} strokeWidth={2} aria-hidden="true" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export function IconTile({ icon: Icon, tone, size = 'md' }) {
  return (
    <span className={`icon-tile${tone === 'teal' ? ' teal' : ''}${size === 'lg' ? ' lg' : size === 'sm' ? ' sm' : ''}`} aria-hidden="true">
      <Icon size={size === 'lg' ? 23 : size === 'sm' ? 17 : 21} strokeWidth={1.8} />
    </span>
  );
}

export function ArrowLink({ to, children, className = 'btn btn-ghost', sameTab = false, ...rest }) {
  const abs = /^https?:/.test(to);
  const ext = abs && !sameTab;
  const inner = (
    <>
      {children}
      <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
    </>
  );
  return ext ? (
    <a href={to} className={className} target="_blank" rel="noopener noreferrer" {...rest}>
      {inner}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : abs ? (
    <a href={to} className={className} {...rest}>
      {inner}
    </a>
  ) : (
    <Link to={to} className={className} {...rest}>
      {inner}
    </Link>
  );
}

export function CtaBand({ title, text, to = '/contact', label = 'Contact Us', tone = 'blue' }) {
  const glow =
    tone === 'teal'
      ? 'radial-gradient(600px 300px at 90% 0%, rgba(45,212,191,.28), transparent 60%)'
      : 'radial-gradient(600px 300px at 10% 0%, rgba(91,140,255,.28), transparent 60%), radial-gradient(500px 280px at 95% 100%, rgba(45,212,191,.2), transparent 60%)';
  return (
    <section className="section-tight">
      <div className="container">
        <Reveal className="cta-band">
          <div className="glow" aria-hidden="true" style={{ background: glow }} />
          <div className="stack gap-12" style={{ maxWidth: 640 }}>
            <h2 className="h2" style={{ fontSize: 'clamp(28px, 3.4vw, 40px)' }}>{title}</h2>
            <p className="lead" style={{ color: '#b8c2d6' }}>{text}</p>
          </div>
          <ArrowLink to={to} className={`btn btn-lg ${tone === 'teal' ? 'btn-teal' : 'btn-primary'}`}>{label}</ArrowLink>
        </Reveal>
      </div>
    </section>
  );
}
