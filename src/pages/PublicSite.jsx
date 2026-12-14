import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { LoaderCircle, CircleAlert } from 'lucide-react';
import SiteRenderer from '../builder/SiteRenderer';
import { getLiveSite, getPreview, getSiteByHost } from '../builder/api';
import '../builder/builder.css';

function setHead(title, description, noindex) {
  document.title = title;
  const set = (sel, attr, key, val) => {
    let el = document.head.querySelector(sel);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', val);
  };
  set('meta[name="description"]', 'name', 'description', description || '');
  set('meta[property="og:title"]', 'property', 'og:title', title);
  set('meta[property="og:description"]', 'property', 'og:description', description || '');
  set('meta[name="robots"]', 'name', 'robots', noindex ? 'noindex' : 'index, follow');
}
function setIcon(href) {
  if (!href) return;
  let el = document.head.querySelector('link[rel="icon"]');
  if (!el) {
    el = document.createElement('link');
    el.rel = 'icon';
    document.head.appendChild(el);
  }
  el.href = href;
}

// A client's generated website.
//   mode 'live'    /site/:slug             the approved version
//   mode 'preview' /site-preview/:id?p=    the client's latest saved version (admin check, not indexed)
//   mode 'host'    the client's own domain  (App.jsx decides this from the address)
export default function PublicSite({ mode = 'live', host = '', initial = null }) {
  const { slug, id } = useParams();
  const [params] = useSearchParams();
  const [data, setData] = useState(initial);
  const [err, setErr] = useState('');

  useEffect(() => {
    if (initial) return undefined;
    const ctl = new AbortController();
    const req = mode === 'preview' ? getPreview(id, params.get('p'), ctl.signal) : mode === 'host' ? getSiteByHost(host, ctl.signal) : getLiveSite(slug, ctl.signal);
    req.then((r) => setData(r.result)).catch((e) => e.name !== 'AbortError' && setErr(e.message));
    return () => ctl.abort();
  }, [mode, slug, id, host, params, initial]);

  useEffect(() => {
    if (!data?.profile) return;
    const p = data.profile;
    setHead(`${p.businessName}${p.tagline ? ` — ${p.tagline}` : ''}`, String(p.description || p.tagline || '').slice(0, 160), mode === 'preview');
    setIcon(p.logo);
    document.body.classList.add('gs-body');
    return () => document.body.classList.remove('gs-body');
  }, [data, mode]);

  if (err)
    return (
      <div className="ed-full-msg">
        <CircleAlert size={28} aria-hidden="true" />
        <h1>{mode === 'preview' ? 'Preview not available' : 'This website is not live yet'}</h1>
        <p>{err}</p>
        {mode !== 'host' && <Link className="btn btn-primary" to="/build-website">Build your own website</Link>}
      </div>
    );
  if (!data)
    return (
      <div className="ed-full-msg" role="status">
        <LoaderCircle size={28} className="spin" aria-hidden="true" />
      </div>
    );
  return (
    <>
      {mode === 'preview' && (
        <div className="gs-preview-bar" role="status">
          Preview of the latest saved version · status: <b>{data.status}</b> · not public
        </div>
      )}
      <SiteRenderer profile={data.profile} site={data.site} />
    </>
  );
}
