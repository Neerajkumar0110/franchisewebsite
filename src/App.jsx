import { lazy, Suspense, useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import { getSiteByHost } from './builder/api';

// Home loads with the first paint; every other page is its own chunk.
const About = lazy(() => import('./pages/About'));
const ClcOne = lazy(() => import('./pages/ClcOne'));
const FranchiseX = lazy(() => import('./pages/FranchiseX'));
const Features = lazy(() => import('./pages/Features'));
const Screenshots = lazy(() => import('./pages/Screenshots'));
const Contact = lazy(() => import('./pages/Contact'));
const BuildWebsite = lazy(() => import('./pages/BuildWebsite'));
const SiteEditor = lazy(() => import('./pages/SiteEditor'));
const PublicSite = lazy(() => import('./pages/PublicSite'));
const PrivacyPolicy = lazy(() => import('./pages/Legal').then((m) => ({ default: m.PrivacyPolicy })));
const Terms = lazy(() => import('./pages/Legal').then((m) => ({ default: m.Terms })));
const NotFound = lazy(() => import('./pages/NotFound'));

// Client websites made with Build Your Website can open on the client's own domain
// (once that domain points at this site's server). On any address that is not ours,
// ask the API which approved website belongs to it.
const OWN_HOSTS = new Set(
  [
    'localhost',
    '127.0.0.1',
    (() => {
      try {
        return new URL(import.meta.env.VITE_SITE_URL || '').hostname.replace(/^www\./, '');
      } catch {
        return '';
      }
    })(),
    ...String(import.meta.env.VITE_MAIN_HOSTS || '')
      .split(',')
      .map((h) => h.trim().toLowerCase().replace(/^www\./, '')),
  ].filter(Boolean)
);
const host = typeof window !== 'undefined' ? window.location.hostname.toLowerCase().replace(/^www\./, '') : '';
const foreignHost = !!host && !OWN_HOSTS.has(host) && !/^[\d.]+$/.test(host) && !host.endsWith('example.com');

const Blank = () => <div style={{ minHeight: '100vh' }} />;

export default function App() {
  const [hostSite, setHostSite] = useState(foreignHost ? undefined : null); // undefined = still checking

  useEffect(() => {
    if (!foreignHost) return undefined;
    const ctl = new AbortController();
    getSiteByHost(host, ctl.signal)
      .then((r) => setHostSite(r.result))
      .catch((e) => e.name !== 'AbortError' && setHostSite(null));
    return () => ctl.abort();
  }, []);

  if (hostSite === undefined) return <Blank />;
  if (hostSite)
    return (
      <Suspense fallback={<Blank />}>
        <PublicSite mode="host" host={host} initial={hostSite} />
      </Suspense>
    );

  return (
    <Suspense fallback={<Blank />}>
      <Routes>
        {/* full-screen pages: the website editor and the client websites */}
        <Route path="build-website/edit/:id" element={<SiteEditor />} />
        <Route path="site/:slug" element={<PublicSite mode="live" />} />
        <Route path="site-preview/:id" element={<PublicSite mode="preview" />} />

        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="clc-one" element={<ClcOne />} />
          <Route path="franchisex" element={<FranchiseX />} />
          <Route path="features" element={<Features />} />
          <Route path="screenshots" element={<Screenshots />} />
          <Route path="contact" element={<Contact />} />
          <Route path="build-website" element={<BuildWebsite />} />
          <Route path="privacy-policy" element={<PrivacyPolicy />} />
          <Route path="terms-and-conditions" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
