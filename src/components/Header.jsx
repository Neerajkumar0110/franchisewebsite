import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, Menu, X, ArrowUpRight, WandSparkles, LayoutDashboard, Phone, MessageCircle, GraduationCap, Clock, Lock, Network, UserCheck, FileText, IndianRupee, MapPin, BarChart3 } from 'lucide-react';
import logo from '../assets/clc-logo-light.png';

const MENUS = {
  clc: {
    label: 'CLC One',
    to: '/clc-one',
    tone: 'blue',
    items: [
      { icon: LayoutDashboard, title: 'Sales & leads', text: 'Pipeline, Lead Pool, Sales 360°', hash: 'sales' },
      { icon: Phone, title: 'Cloud calling', text: 'Browser phone, auto-dialer, IVR', hash: 'calling' },
      { icon: MessageCircle, title: 'WhatsApp & marketing', text: 'Shared inbox, lead capture', hash: 'communication' },
      { icon: GraduationCap, title: 'LMS & assessments', text: 'Live classes, recordings, tests', hash: 'lms' },
      { icon: Clock, title: 'HRMS & tasks', text: 'Employee Portal, leave, tasks', hash: 'hrms' },
      { icon: Lock, title: 'Roles & security', text: 'Department roles, permissions', hash: 'access' },
    ],
  },
  fx: {
    label: 'FranchiseX',
    to: '/franchisex',
    tone: 'teal',
    items: [
      { icon: Network, title: 'Partner roles', text: 'Franchisor, franchisee, collaborator', hash: 'roles' },
      { icon: UserCheck, title: 'Candidate referrals', text: 'Seven stages to admission', hash: 'referrals' },
      { icon: MapPin, title: 'States & districts', text: 'All-India allocation', hash: 'districts' },
      { icon: FileText, title: 'Documents', text: 'Verified and stored encrypted', hash: 'documents' },
      { icon: IndianRupee, title: 'Fees & EMI', text: 'No-cost EMI and payouts', hash: 'documents' },
      { icon: BarChart3, title: 'Reports', text: 'Conversion and CSV exports', hash: 'reports' },
    ],
  },
};

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About Us' },
  { menu: 'clc' },
  { menu: 'fx' },
  { to: '/features', label: 'Features' },
  { to: '/screenshots', label: 'Solutions', title: 'Product screenshots and solutions' },
  { to: '/contact', label: 'Contact Us' },
];

function Dropdown({ id, menu, open, setOpen }) {
  const ref = useRef(null);
  const { pathname } = useLocation();
  const active = pathname.startsWith(menu.to);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(null);
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(null);
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open, setOpen]);
  return (
    <div className={`dd${open ? ' open' : ''}`} ref={ref} onMouseEnter={() => setOpen(id)} onMouseLeave={() => setOpen(null)}>
      <button type="button" className={`nav-link${active ? ' active' : ''}`} aria-expanded={open} aria-controls={`dd-${id}`} onClick={() => setOpen(open ? null : id)}>
        {menu.label}
        <ChevronDown size={15} strokeWidth={2} aria-hidden="true" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id={`dd-${id}`}
            className="dd-panel"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8, x: '-50%' }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, x: '-50%' }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 6, x: '-50%' }}
            transition={{ duration: 0.18 }}
            style={reduce ? undefined : { transform: 'none' }}
          >
            {menu.items.map((it) => (
              <Link key={it.title} to={`${menu.to}#${it.hash}`} className="dd-item" onClick={() => setOpen(null)}>
                <span className={`icon-tile sm${menu.tone === 'teal' ? ' teal' : ''}`} aria-hidden="true">
                  <it.icon size={17} strokeWidth={1.8} />
                </span>
                <span>
                  <b>{it.title}</b>
                  <small>{it.text}</small>
                </span>
              </Link>
            ))}
            <div className="dd-foot">
              <span className="small">Everything in {menu.label}</span>
              <Link to={menu.to} onClick={() => setOpen(null)} style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontWeight: 600 }}>
                Open {menu.label} <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(null);
  const [mobile, setMobile] = useState(false);
  const [sub, setSub] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const { pathname, hash } = useLocation();
  const menuBtn = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // close menus on navigation
  useEffect(() => {
    setMobile(false);
    setOpen(null);
    setSub(null);
  }, [pathname, hash]);

  // mobile menu: lock page scroll, close on Escape
  useEffect(() => {
    if (!mobile) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMobile(false);
        menuBtn.current && menuBtn.current.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
    };
  }, [mobile]);

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
      <div className="container container-wide header-inner">
        <Link to="/" className="brand" aria-label="Career Lab Consulting — home">
          <img src={logo} alt="Career Lab Consulting" width="160" height="34" />
        </Link>

        <nav className="main-nav" aria-label="Main">
          {LINKS.map((l) =>
            l.menu ? (
              <Dropdown key={l.menu} id={l.menu} menu={MENUS[l.menu]} open={open === l.menu} setOpen={setOpen} />
            ) : (
              <NavLink key={l.to} to={l.to} end={l.end} title={l.title} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
                {l.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="header-cta">
          <Link to="/clc-one" className="btn btn-ghost btn-sm hide-md">Explore CLC One</Link>
          <Link to="/franchisex" className="btn btn-ghost btn-sm hide-md">Explore FranchiseX</Link>
          <Link to="/build-website" className="btn btn-teal btn-sm" title="Tell us your requirements — get your website with drag and drop">
            <WandSparkles size={15} strokeWidth={2.2} aria-hidden="true" /> Build Your Website
          </Link>
          <Link to="/contact" className="btn btn-primary btn-sm">
            Contact Us <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
          </Link>
        </div>

        <button ref={menuBtn} type="button" className="menu-btn" aria-label={mobile ? 'Close menu' : 'Open menu'} aria-expanded={mobile} aria-controls="mobile-menu" onClick={() => setMobile((v) => !v)}>
          {mobile ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      {/* portal: the header's backdrop-filter would otherwise trap this fixed panel inside the header */}
      {createPortal(
      <AnimatePresence>
        {mobile && (
          <motion.nav
            id="mobile-menu"
            className="mobile-menu"
            aria-label="Main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            {LINKS.map((l) =>
              l.menu ? (
                <div key={l.menu}>
                  <button type="button" className="m-link" aria-expanded={sub === l.menu} onClick={() => setSub(sub === l.menu ? null : l.menu)}>
                    {MENUS[l.menu].label}
                    <ChevronDown size={18} aria-hidden="true" style={{ transform: sub === l.menu ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }} />
                  </button>
                  {sub === l.menu && (
                    <div className="m-sub">
                      <Link to={MENUS[l.menu].to}>Overview</Link>
                      {MENUS[l.menu].items.map((it) => (
                        <Link key={it.title} to={`${MENUS[l.menu].to}#${it.hash}`}>{it.title}</Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => `m-link${isActive ? ' active' : ''}`}>
                  {l.label}
                </NavLink>
              )
            )}
            <div className="m-cta">
              <Link to="/clc-one" className="btn btn-ghost btn-lg">Explore CLC One</Link>
              <Link to="/franchisex" className="btn btn-ghost-teal btn-ghost btn-lg">Explore FranchiseX</Link>
              <Link to="/build-website" className="btn btn-teal btn-lg">Build Your Website</Link>
              <Link to="/contact" className="btn btn-primary btn-lg">Contact Us</Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>,
      document.body
      )}
    </header>
  );
}
