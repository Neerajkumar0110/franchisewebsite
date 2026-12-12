import { Link } from 'react-router-dom';
import { ArrowUp, Mail, Phone, MapPin } from 'lucide-react';
import logo from '../assets/clc-logo-light.png';
import { COMPANY, SOCIALS } from '../lib/site';
import { BrandIcon } from './BrandIcons';

export default function Footer() {
  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    document.getElementById('main')?.focus({ preventScroll: true });
  };
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col" style={{ gap: 16 }}>
            <Link to="/" aria-label="Career Lab Consulting — home" style={{ alignSelf: 'flex-start' }}>
              <img src={logo} alt="Career Lab Consulting" width="180" height="38" style={{ height: 38, width: 'auto' }} />
            </Link>
            <p className="small" style={{ margin: 0, maxWidth: 380, lineHeight: 1.7, color: '#93a0b8' }}>
              Career Lab Consulting builds CLC One for business management and FranchiseX for franchise and referral growth.
            </p>
            <a className="contact-line" href={`mailto:${COMPANY.email}`}><Mail size={16} aria-hidden="true" />{COMPANY.email}</a>
            <a className="contact-line" href={COMPANY.phoneHref}><Phone size={16} aria-hidden="true" />{COMPANY.phone}</a>
            <span className="contact-line"><MapPin size={16} aria-hidden="true" />{COMPANY.office}</span>
            <div className="socials" aria-label="Career Lab Consulting on social media">
              {SOCIALS.map((s) => (
                <a key={s.key} className="social" href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (opens in a new tab)`}>
                  <BrandIcon name={s.key} size={17} />
                </a>
              ))}
            </div>
          </div>
          <nav className="footer-col" aria-label="Products">
            <h2>Products</h2>
            <Link to="/clc-one">CLC One</Link>
            <Link to="/franchisex">FranchiseX</Link>
            <Link to="/features">Features</Link>
            <Link to="/screenshots">Product screenshots</Link>
          </nav>
          <nav className="footer-col" aria-label="Company">
            <h2>Company</h2>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact Us</Link>
            <a href={COMPANY.website} target="_blank" rel="noopener noreferrer">careerlabconsulting.com</a>
          </nav>
          <nav className="footer-col" aria-label="Legal">
            <h2>Legal</h2>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Career Lab Consulting. All rights reserved.</span>
          <button type="button" className="to-top" onClick={toTop} aria-label="Back to top">
            <ArrowUp size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
