import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import SpaceBackground from './SpaceBackground';

// New page → top of the page (or the #section in the link), and move focus to
// the main region so keyboard and screen-reader users start at the content.
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      let tries = 0;
      const go = () => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        else if (tries++ < 20) setTimeout(go, 50); // lazy page still loading
      };
      go();
      return;
    }
    window.scrollTo(0, 0);
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [pathname, hash]);
  return null;
}

// Pointer glow: feeds the cursor position to the card spotlight and the soft light
// that follows the mouse across the space background (styles live in global.css).
function usePointerGlow() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return undefined;
    const root = document.documentElement;
    let raf = 0;
    let ev = null;
    const apply = () => {
      raf = 0;
      if (!ev) return;
      root.style.setProperty('--px', `${ev.clientX}px`);
      root.style.setProperty('--py', `${ev.clientY}px`);
      const card = ev.target.closest && ev.target.closest('.card, .product-card, .shot, .stat');
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${ev.clientX - r.left}px`);
        card.style.setProperty('--my', `${ev.clientY - r.top}px`);
      }
    };
    const onMove = (e) => {
      ev = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);
}

function PageLoading() {
  return (
    <div className="container" role="status" aria-live="polite" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <span className="small">Loading…</span>
    </div>
  );
}

export default function Layout() {
  usePointerGlow();
  return (
    <>
      <SpaceBackground />
      <a href="#main" className="skip-link">Skip to content</a>
      <ScrollManager />
      <Header />
      <main id="main" tabIndex={-1} style={{ outline: 'none' }}>
        <Suspense fallback={<PageLoading />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
