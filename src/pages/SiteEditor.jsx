import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft, Undo2, Redo2, Monitor, Smartphone, Eye, Pencil, Save, LoaderCircle, CircleAlert, CircleCheck, Plus, Layers, Palette, GripVertical, EyeOff, Trash2, ImagePlus, X, ExternalLink, Clock, MousePointerClick,
} from 'lucide-react';
import SiteRenderer, { ICONS } from '../builder/SiteRenderer';
import { CARD_SECTIONS, FONTS, ICON_NAMES, ITEM_FIELDS, SECTION_FIELDS, SECTION_INFO, newItem, newSection, shrinkImage, uid } from '../builder/model';
import { endDrag, getDrag, sideOf, startDrag } from '../builder/dnd';
import { getBuild, recallKey, rememberKey, saveBuild } from '../builder/api';
import '../builder/builder.css';

const clone = (v) => (typeof structuredClone === 'function' ? structuredClone(v) : JSON.parse(JSON.stringify(v)));
const STATUS_TEXT = {
  Draft: 'Not sent yet',
  'In review': 'Waiting for our check',
  'Changes requested': 'Changes requested',
  Live: 'Live',
  Rejected: 'Not accepted',
};
const DOMAIN_RX = /^(?=.{4,253}$)(?!-)([a-z0-9-]{1,63}(?<!-)\.)+[a-z]{2,24}$/;

// ---------- small form pieces for the side panels ----------
function TextField({ label, value, onChange, long, placeholder, max = 300 }) {
  const id = useMemo(() => `ed-${uid()}`, []);
  return (
    <div className="ed-field">
      <label htmlFor={id}>{label}</label>
      {long ? (
        <textarea id={id} rows={4} value={value || ''} maxLength={max * 5} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
      ) : (
        <input id={id} value={value || ''} maxLength={max} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
      )}
    </div>
  );
}

function ImageField({ label, value, onChange, max = 1400 }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const pick = async (file) => {
    if (!file) return;
    setBusy(true);
    setErr('');
    try {
      onChange(await shrinkImage(file, { max }));
    } catch (e) {
      setErr(e.message);
    }
    setBusy(false);
  };
  return (
    <div className="ed-field">
      <span className="ed-label">{label}</span>
      <div className="ed-img">
        {value ? <img src={value} alt="" /> : <span className="ed-img-empty"><ImagePlus size={20} aria-hidden="true" /></span>}
        <div className="stack gap-8">
          <label className="ed-btn">
            {busy ? <LoaderCircle size={14} className="spin" /> : <ImagePlus size={14} />} {value ? 'Change' : 'Upload'}
            <input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={(e) => pick(e.target.files?.[0])} />
          </label>
          {value && (
            <button type="button" className="ed-btn ghost" onClick={() => onChange('')}>
              <X size={14} /> Remove
            </button>
          )}
        </div>
      </div>
      {err && <span className="ed-err">{err}</span>}
    </div>
  );
}

function IconField({ value, onChange }) {
  return (
    <div className="ed-field">
      <span className="ed-label">Icon</span>
      <div className="ed-icons" role="radiogroup" aria-label="Icon">
        <button type="button" role="radio" aria-checked={!value} className={!value ? 'on' : ''} onClick={() => onChange('')} title="No icon">
          <X size={16} />
        </button>
        {ICON_NAMES.map((n) => {
          const I = ICONS[n];
          return (
            <button key={n} type="button" role="radio" aria-checked={value === n} className={value === n ? 'on' : ''} onClick={() => onChange(n)} title={n}>
              <I size={16} />
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Choice({ label, value, options, onChange }) {
  return (
    <div className="ed-field">
      <span className="ed-label">{label}</span>
      <div className="ed-seg" role="radiogroup" aria-label={label}>
        {options.map(([v, l]) => (
          <button key={v} type="button" role="radio" aria-checked={value === v} className={value === v ? 'on' : ''} onClick={() => onChange(v)}>
            {l}
          </button>
        ))}
      </div>
    </div>
  );
}

// ---------- the editor ----------
export default function SiteEditor() {
  const { id } = useParams();
  const [key, setKey] = useState('');
  const [doc, setDoc] = useState(null); // { profile, site }
  const [meta, setMeta] = useState(null); // status, slug, adminNotes, hasLive…
  const [loadErr, setLoadErr] = useState('');
  const [selected, setSelected] = useState(null);
  const [tab, setTab] = useState('add');
  const [device, setDevice] = useState('desktop');
  const [preview, setPreview] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState(null); // { ok, text }
  const [layerDrop, setLayerDrop] = useState(null);
  const past = useRef([]);
  const future = useRef([]);
  const lastTag = useRef({ tag: '', at: 0 });
  const [, force] = useState(0);

  // the edit key comes in the link (#k=…) the first time, then from this device
  useEffect(() => {
    const m = /[#&]k=([\w-]+)/.exec(window.location.hash || '');
    let k = m ? m[1] : recallKey(id);
    if (m) {
      rememberKey(id, k);
      window.history.replaceState(null, '', window.location.pathname);
    }
    setKey(k);
    if (!k) {
      setLoadErr('Open this page from the link in your email — it carries your key to the editor.');
      return undefined;
    }
    const ctl = new AbortController();
    getBuild(id, k, ctl.signal)
      .then((r) => {
        const { profile, site, ...rest } = r.result;
        setDoc({ profile, site });
        setMeta(rest);
      })
      .catch((e) => e.name !== 'AbortError' && setLoadErr(e.message));
    return () => ctl.abort();
  }, [id]);

  useEffect(() => {
    document.title = doc ? `Editing — ${doc.profile.businessName}` : 'Website editor';
    let robots = document.querySelector('meta[name="robots"]');
    if (robots) robots.setAttribute('content', 'noindex');
  }, [doc]);

  useEffect(() => {
    if (!dirty) return undefined;
    const warn = (e) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  // every change goes through commit → undo history. Typing in one field within
  // a second counts as one step.
  const commit = useCallback((fn, tag = '') => {
    setDoc((cur) => {
      if (!cur) return cur;
      const next = clone(cur);
      fn(next);
      const now = Date.now();
      const same = tag && lastTag.current.tag === tag && now - lastTag.current.at < 1200;
      if (!same) {
        past.current.push(cur);
        if (past.current.length > 60) past.current.shift();
      }
      lastTag.current = { tag, at: now };
      future.current = [];
      return next;
    });
    setDirty(true);
    setSaveMsg(null);
  }, []);

  const undo = useCallback(() => {
    setDoc((cur) => {
      if (!past.current.length) return cur;
      future.current.push(cur);
      lastTag.current = { tag: '', at: 0 };
      return past.current.pop();
    });
    setDirty(true);
    force((n) => n + 1);
  }, []);
  const redo = useCallback(() => {
    setDoc((cur) => {
      if (!future.current.length) return cur;
      past.current.push(cur);
      return future.current.pop();
    });
    setDirty(true);
    force((n) => n + 1);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (!(e.ctrlKey || e.metaKey) || ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
      if (e.key.toLowerCase() === 'z' && !e.shiftKey) {
        e.preventDefault();
        undo();
      } else if (e.key.toLowerCase() === 'y' || (e.key.toLowerCase() === 'z' && e.shiftKey)) {
        e.preventDefault();
        redo();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [undo, redo]);

  // ----- operations used by the canvas, the layers list and the panels -----
  const findSec = (d, sid) => d.site.sections.find((s) => s.id === sid);
  const ops = useMemo(
    () => ({
      moveSection: (sid, to) =>
        commit((d) => {
          const arr = d.site.sections;
          const from = arr.findIndex((s) => s.id === sid);
          if (from < 0) return;
          const [s] = arr.splice(from, 1);
          arr.splice(to > from ? to - 1 : to, 0, s);
        }),
      insertSection: (type, at) => {
        const s = newSection(type, doc?.profile);
        commit((d) => d.site.sections.splice(Math.max(0, Math.min(at, d.site.sections.length)), 0, s));
        setSelected({ sid: s.id });
      },
      moveItem: (fromSid, iid, toSid, to) =>
        commit((d) => {
          const a = findSec(d, fromSid);
          const b = findSec(d, toSid);
          if (!a || !b || !CARD_SECTIONS.includes(b.type)) return;
          const from = a.items.findIndex((x) => x.id === iid);
          if (from < 0) return;
          const [it] = a.items.splice(from, 1);
          const at = a === b && to > from ? to - 1 : to;
          b.items.splice(Math.max(0, Math.min(at, b.items.length)), 0, it);
        }),
      sectionAction: (sid, action) => {
        if (action === 'delete' && !window.confirm('Delete this section?')) return;
        let dupId = null;
        commit((d) => {
          const arr = d.site.sections;
          const i = arr.findIndex((s) => s.id === sid);
          if (i < 0) return;
          if (action === 'up' && i > 0) [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]];
          if (action === 'down' && i < arr.length - 1) [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]];
          if (action === 'toggle') arr[i].hidden = !arr[i].hidden;
          if (action === 'delete') arr.splice(i, 1);
          if (action === 'duplicate') {
            const c = clone(arr[i]);
            c.id = uid();
            c.items = c.items.map((it) => ({ ...it, id: uid() }));
            dupId = c.id;
            arr.splice(i + 1, 0, c);
          }
        });
        if (action === 'delete') setSelected(null);
        if (dupId) setSelected({ sid: dupId });
      },
      itemAction: (sid, iid, action) => {
        let dupId = null;
        commit((d) => {
          const s = findSec(d, sid);
          if (!s) return;
          const i = s.items.findIndex((x) => x.id === iid);
          if (i < 0) return;
          if (action === 'prev' && i > 0) [s.items[i - 1], s.items[i]] = [s.items[i], s.items[i - 1]];
          if (action === 'next' && i < s.items.length - 1) [s.items[i + 1], s.items[i]] = [s.items[i], s.items[i + 1]];
          if (action === 'delete') s.items.splice(i, 1);
          if (action === 'duplicate') {
            const c = { ...clone(s.items[i]), id: uid() };
            dupId = c.id;
            s.items.splice(i + 1, 0, c);
          }
        });
        if (action === 'delete') setSelected({ sid });
        if (dupId) setSelected({ sid, iid: dupId });
      },
      addItem: (sid) => {
        let nid = null;
        commit((d) => {
          const s = findSec(d, sid);
          if (!s || s.items.length >= 24) return;
          const it = newItem(s.type);
          nid = it.id;
          s.items.push(it);
        });
        if (nid) setSelected({ sid, iid: nid });
      },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [commit, doc?.profile?.businessName]
  );

  const setSec = (sid, k, v) =>
    commit((d) => {
      const s = findSec(d, sid);
      if (s) {
        s[k] = v;
        delete s.sample;
      }
    }, `s:${sid}:${k}`);
  const setItem = (sid, iid, k, v) =>
    commit((d) => {
      const it = findSec(d, sid)?.items.find((x) => x.id === iid);
      if (it) {
        it[k] = v;
        delete it.sample;
      }
    }, `i:${iid}:${k}`);
  const setProfile = (k, v) => commit((d) => (d.profile[k] = v), `p:${k}`);

  const save = async () => {
    if (!doc || saving) return;
    const d = String(doc.profile.domain || '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '').replace(/^www\./, '');
    if (d && !DOMAIN_RX.test(d)) {
      setTab('brand');
      setSaveMsg({ ok: false, text: 'Your domain should look like mybusiness.com (Brand tab).' });
      return;
    }
    setSaving(true);
    setSaveMsg(null);
    try {
      const r = await saveBuild(id, key, { ...doc.profile, domain: d }, doc.site);
      const { profile, site, ...rest } = r.result;
      setMeta(rest);
      setDoc({ profile, site });
      setDirty(false);
      setSaveMsg({ ok: true, text: r.message || 'Saved and sent to our team.' });
    } catch (e) {
      setSaveMsg({ ok: false, text: e.message });
    }
    setSaving(false);
  };

  // ----- layers list drag and drop -----
  const layerOver = (e, s) => {
    const dg = getDrag();
    if (!dg || (dg.kind !== 'section' && dg.kind !== 'new')) return;
    e.preventDefault();
    const side = sideOf(e, e.currentTarget, 'y');
    if (!layerDrop || layerDrop.sid !== s.id || layerDrop.side !== side) setLayerDrop({ sid: s.id, side });
  };
  const layerDropOn = (e, idx) => {
    const dg = getDrag();
    if (!dg) return;
    e.preventDefault();
    const at = idx + (sideOf(e, e.currentTarget, 'y') === 'after' ? 1 : 0);
    if (dg.kind === 'section') ops.moveSection(dg.sid, at);
    if (dg.kind === 'new') ops.insertSection(dg.type, at);
    endDrag();
    setLayerDrop(null);
  };

  if (loadErr)
    return (
      <div className="ed-full-msg">
        <CircleAlert size={28} aria-hidden="true" />
        <h1>We could not open your website</h1>
        <p>{loadErr}</p>
        <Link className="btn btn-primary" to="/build-website">Start a new website</Link>
      </div>
    );
  if (!doc)
    return (
      <div className="ed-full-msg" role="status">
        <LoaderCircle size={28} className="spin" aria-hidden="true" />
        <p>Opening your website…</p>
      </div>
    );

  const { profile, site } = doc;
  const selSec = selected ? site.sections.find((s) => s.id === selected.sid) : null;
  const selItem = selSec && selected.iid ? selSec.items.find((x) => x.id === selected.iid) : null;
  const samples = site.sections.reduce((n, s) => n + (s.hidden ? 0 : (s.sample ? 1 : 0) + s.items.filter((i) => i.sample).length), 0);

  const insertAt = () => {
    if (!selSec) return Math.max(0, site.sections.length - (site.sections.at(-1)?.type === 'contact' ? 1 : 0));
    return site.sections.findIndex((s) => s.id === selSec.id) + 1;
  };

  return (
    <div className={`ed${preview ? ' ed-preview' : ''}`}>
      {/* ---------- top bar ---------- */}
      <header className="ed-top">
        <Link to="/build-website" className="ed-icon-btn" title="Back" aria-label="Back to Build your website"><ArrowLeft size={18} /></Link>
        <div className="ed-title">
          <b>{profile.businessName}</b>
          <span className={`ed-status s-${(meta?.status || 'Draft').replace(/\s/g, '-').toLowerCase()}`}>{STATUS_TEXT[meta?.status] || meta?.status}</span>
        </div>
        <div className="ed-top-mid">
          <button type="button" className="ed-icon-btn" onClick={undo} disabled={!past.current.length} title="Undo (Ctrl+Z)" aria-label="Undo"><Undo2 size={18} /></button>
          <button type="button" className="ed-icon-btn" onClick={redo} disabled={!future.current.length} title="Redo (Ctrl+Y)" aria-label="Redo"><Redo2 size={18} /></button>
          <span className="ed-sep" />
          <div className="ed-seg small" role="radiogroup" aria-label="Screen size">
            <button type="button" role="radio" aria-checked={device === 'desktop'} className={device === 'desktop' ? 'on' : ''} onClick={() => setDevice('desktop')} title="Computer"><Monitor size={16} /></button>
            <button type="button" role="radio" aria-checked={device === 'mobile'} className={device === 'mobile' ? 'on' : ''} onClick={() => setDevice('mobile')} title="Phone"><Smartphone size={16} /></button>
          </div>
          <button type="button" className={`ed-btn ghost${preview ? ' on' : ''}`} onClick={() => setPreview((v) => !v)}>
            {preview ? <Pencil size={15} /> : <Eye size={15} />} {preview ? 'Edit' : 'Preview'}
          </button>
        </div>
        <div className="ed-top-right">
          {meta?.hasLive && meta?.slug && (
            <a className="ed-btn ghost" href={`/site/${meta.slug}`} target="_blank" rel="noopener noreferrer"><ExternalLink size={15} /> Live site</a>
          )}
          <button type="button" className="ed-btn primary" onClick={save} disabled={saving}>
            {saving ? <LoaderCircle size={16} className="spin" /> : <Save size={16} />} {saving ? 'Saving…' : 'Save & send for review'}
          </button>
        </div>
      </header>

      {(saveMsg || meta?.status === 'Changes requested' || meta?.status === 'Rejected' || (meta?.status === 'In review' && !dirty) || (meta?.status === 'Live' && !dirty)) && (
        <div className={`ed-banner ${saveMsg ? (saveMsg.ok ? 'ok' : 'err') : meta.status === 'Changes requested' || meta.status === 'Rejected' ? 'warn' : 'ok'}`} role="status">
          {saveMsg ? (
            <>{saveMsg.ok ? <CircleCheck size={17} /> : <CircleAlert size={17} />} {saveMsg.text}</>
          ) : meta.status === 'Changes requested' || meta.status === 'Rejected' ? (
            <>
              <CircleAlert size={17} /> <span><b>{meta.status === 'Rejected' ? 'Our team could not accept this website.' : 'Our team asked for a few changes:'}</b> {meta.adminNotes}</span>
            </>
          ) : meta.status === 'Live' ? (
            <>
              <CircleCheck size={17} /> Your website is live{meta.slug ? <> at <a href={`/site/${meta.slug}`} target="_blank" rel="noopener noreferrer">/site/{meta.slug}</a></> : ''}{profile.domain ? ` — ${profile.domain} opens it once our team connects the domain` : ''}. New changes go live after our check.
            </>
          ) : (
            <>
              <Clock size={17} /> Saved. Our team is checking your website and will make it live — you can keep editing; save again to send the new version.
            </>
          )}
        </div>
      )}

      <div className="ed-body">
        {/* ---------- left: add / layers / brand ---------- */}
        {!preview && (
          <aside className="ed-left" aria-label="Sections and brand">
            <div className="ed-tabs" role="tablist">
              {[['add', 'Add', Plus], ['layers', 'Sections', Layers], ['brand', 'Brand', Palette]].map(([k, l, I]) => (
                <button key={k} type="button" role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>
                  <I size={15} /> {l}
                </button>
              ))}
            </div>

            {tab === 'add' && (
              <div className="ed-pane">
                <p className="ed-hint">Drag a section onto the page, or click to add it {selSec ? 'after the selected section' : 'at the end'}.</p>
                <div className="ed-lib">
                  {Object.entries(SECTION_INFO).map(([type, info]) => (
                    <button
                      key={type}
                      type="button"
                      className="ed-lib-item"
                      draggable
                      onDragStart={(e) => startDrag(e, { kind: 'new', type })}
                      onDragEnd={() => endDrag()}
                      onClick={() => ops.insertSection(type, insertAt())}
                    >
                      <GripVertical size={14} className="ed-muted" aria-hidden="true" />
                      <span>
                        <b>{info.label}</b>
                        <small>{info.hint}</small>
                      </span>
                      <Plus size={15} aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {tab === 'layers' && (
              <div className="ed-pane">
                <p className="ed-hint">Drag to change the order. Cards move on the page itself — drag them into any section.</p>
                <ul className="ed-layers" onDragLeave={(e) => !e.currentTarget.contains(e.relatedTarget) && setLayerDrop(null)}>
                  {site.sections.map((s, i) => (
                    <li
                      key={s.id}
                      className={`${selected?.sid === s.id ? 'on' : ''}${s.hidden ? ' off' : ''}${layerDrop?.sid === s.id ? ` drop-${layerDrop.side}` : ''}`}
                      draggable
                      onDragStart={(e) => startDrag(e, { kind: 'section', sid: s.id })}
                      onDragEnd={() => {
                        endDrag();
                        setLayerDrop(null);
                      }}
                      onDragOver={(e) => layerOver(e, s)}
                      onDrop={(e) => layerDropOn(e, i)}
                    >
                      <GripVertical size={14} className="ed-muted" aria-hidden="true" />
                      <button type="button" className="ed-layer-name" onClick={() => {
                        setSelected({ sid: s.id });
                        document.querySelector(`[data-sid="${s.id}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}>
                        <b>{SECTION_INFO[s.type]?.label}</b>
                        <small>{s.heading || (CARD_SECTIONS.includes(s.type) ? `${s.items.length} cards` : '')}</small>
                      </button>
                      <button type="button" className="ed-icon-btn sm" title={s.hidden ? 'Show' : 'Hide'} onClick={() => ops.sectionAction(s.id, 'toggle')}>{s.hidden ? <EyeOff size={14} /> : <Eye size={14} />}</button>
                      <button type="button" className="ed-icon-btn sm danger" title="Delete" onClick={() => ops.sectionAction(s.id, 'delete')}><Trash2 size={14} /></button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {tab === 'brand' && (
              <div className="ed-pane">
                <TextField label="Business name" value={profile.businessName} max={120} onChange={(v) => setProfile('businessName', v)} />
                <ImageField label="Logo" value={profile.logo} max={480} onChange={(v) => setProfile('logo', v)} />
                <div className="ed-field">
                  <span className="ed-label">Colours</span>
                  <div className="row gap-12">
                    <label className="ed-color">Main <input type="color" value={profile.colors?.primary || '#2563eb'} onChange={(e) => commit((d) => (d.profile.colors = { ...d.profile.colors, primary: e.target.value }), 'p:c1')} /></label>
                    <label className="ed-color">Second <input type="color" value={profile.colors?.accent || '#f59e0b'} onChange={(e) => commit((d) => (d.profile.colors = { ...d.profile.colors, accent: e.target.value }), 'p:c2')} /></label>
                  </div>
                </div>
                <Choice label="Look" value={profile.theme} options={[['light', 'Light'], ['dark', 'Dark']]} onChange={(v) => setProfile('theme', v)} />
                <Choice label="Font" value={profile.font} options={Object.entries(FONTS).map(([k, f]) => [k, f.label])} onChange={(v) => setProfile('font', v)} />
                <div className="ed-group">Domain</div>
                <TextField label="Your domain" value={profile.domain} max={253} placeholder="mybusiness.com" onChange={(v) => setProfile('domain', v)} />
                <div className="ed-group">Contact details (shown on the site)</div>
                <TextField label="Phone" value={profile.phone} max={24} onChange={(v) => setProfile('phone', v)} />
                <TextField label="WhatsApp" value={profile.whatsapp} max={24} onChange={(v) => setProfile('whatsapp', v)} />
                <TextField label="Email" value={profile.email} max={160} onChange={(v) => setProfile('email', v)} />
                <TextField label="Address" value={profile.address} long max={80} onChange={(v) => setProfile('address', v)} />
                <TextField label="City" value={profile.city} max={80} onChange={(v) => setProfile('city', v)} />
                <div className="ed-group">Social links</div>
                {['facebook', 'instagram', 'linkedin', 'youtube', 'x'].map((k) => (
                  <TextField key={k} label={k === 'x' ? 'X (Twitter)' : k[0].toUpperCase() + k.slice(1)} value={profile.socials?.[k]} placeholder="https://" onChange={(v) => commit((d) => (d.profile.socials = { ...d.profile.socials, [k]: v.trim() }), `p:s:${k}`)} />
                ))}
              </div>
            )}
          </aside>
        )}

        {/* ---------- canvas ---------- */}
        <div className="ed-canvas" onClick={() => !preview && setSelected(null)}>
          <div className={`ed-frame ${device}`} onClick={(e) => e.stopPropagation()}>
            <SiteRenderer
              profile={profile}
              site={site}
              editing={!preview}
              selected={selected}
              onSelect={setSelected}
              ops={ops}
              device={device}
            />
          </div>
        </div>

        {/* ---------- right: inspector ---------- */}
        {!preview && (
          <aside className={`ed-right${selSec ? ' open' : ''}`} aria-label="Edit selected">
            {!selSec ? (
              <div className="ed-pane">
                <div className="ed-empty">
                  <MousePointerClick size={26} aria-hidden="true" />
                  <b>Click any section or card to edit it</b>
                  <p>Drag the <GripVertical size={13} style={{ display: 'inline', verticalAlign: '-2px' }} /> handle to move a section. Drag a card to move it — even into another section. When you are happy, press <b>Save & send for review</b>.</p>
                  {samples > 0 && <p className="ed-warn">{samples} part{samples === 1 ? '' : 's'} still show example text (marked “Example”). Replace them with your own before you save.</p>}
                </div>
              </div>
            ) : selItem ? (
              <div className="ed-pane">
                <div className="ed-pane-head">
                  <button type="button" className="ed-link" onClick={() => setSelected({ sid: selSec.id })}>← {SECTION_INFO[selSec.type]?.label}</button>
                  <b>Card</b>
                </div>
                {(ITEM_FIELDS[selSec.type] || ITEM_FIELDS.services).map(([k, label, kind]) =>
                  k === 'icon' ? (
                    <IconField key={k} value={selItem.icon} onChange={(v) => setItem(selSec.id, selItem.id, 'icon', v)} />
                  ) : k === 'image' ? (
                    <ImageField key={k} label={label} value={selItem.image} max={selSec.type === 'team' ? 600 : 1400} onChange={(v) => setItem(selSec.id, selItem.id, 'image', v)} />
                  ) : (
                    <TextField key={k} label={label} long={kind === 'long'} value={selItem[k]} max={k === 'value' ? 40 : 200} onChange={(v) => setItem(selSec.id, selItem.id, k, v)} />
                  )
                )}
                <div className="row gap-8">
                  <button type="button" className="ed-btn ghost" onClick={() => ops.itemAction(selSec.id, selItem.id, 'duplicate')}>Duplicate</button>
                  <button type="button" className="ed-btn danger" onClick={() => ops.itemAction(selSec.id, selItem.id, 'delete')}><Trash2 size={14} /> Delete card</button>
                </div>
              </div>
            ) : (
              <div className="ed-pane">
                <div className="ed-pane-head">
                  <b>{SECTION_INFO[selSec.type]?.label}</b>
                </div>
                {(SECTION_FIELDS[selSec.type] || []).map(([k, label, kind]) =>
                  k === 'image' ? (
                    <ImageField key={k} label={label} value={selSec.image} onChange={(v) => setSec(selSec.id, 'image', v)} />
                  ) : k === 'layout' ? (
                    <Choice
                      key={k}
                      label={label}
                      value={selSec.layout || (selSec.type === 'about' ? 'right' : 'left')}
                      options={selSec.type === 'about' ? [['left', 'Photo left'], ['right', 'Photo right']] : [['left', 'Left'], ['center', 'Centre']]}
                      onChange={(v) => setSec(selSec.id, 'layout', v)}
                    />
                  ) : (
                    <TextField key={k} label={label} long={kind === 'long'} value={selSec[k]} max={k.startsWith('cta') ? 120 : 200} placeholder={k.endsWith('Link') ? '#contact, https://… or tel:…' : undefined} onChange={(v) => setSec(selSec.id, k, v)} />
                  )
                )}
                {selSec.type !== 'hero' && (
                  <Choice label="Background" value={selSec.tone || 'plain'} options={[['plain', 'Plain'], ['soft', 'Soft'], ['brand', 'Brand colour']]} onChange={(v) => setSec(selSec.id, 'tone', v)} />
                )}
                {selSec.type === 'hero' && !selSec.image && (
                  <Choice label="Background" value={selSec.tone || 'brand'} options={[['plain', 'Plain'], ['soft', 'Soft'], ['brand', 'Brand colour']]} onChange={(v) => setSec(selSec.id, 'tone', v)} />
                )}
                {selSec.type === 'contact' && <p className="ed-hint">Phone, WhatsApp, email and address come from the Brand tab.</p>}
                {CARD_SECTIONS.includes(selSec.type) && (
                  <div className="ed-field">
                    <span className="ed-label">Cards ({selSec.items.length})</span>
                    <ul className="ed-cardlist">
                      {selSec.items.map((it) => (
                        <li key={it.id}>
                          <button type="button" onClick={() => setSelected({ sid: selSec.id, iid: it.id })}>{it.title || it.value || it.text?.slice(0, 40) || 'Card'}{it.sample ? ' · example' : ''}</button>
                        </li>
                      ))}
                    </ul>
                    <button type="button" className="ed-btn ghost" onClick={() => ops.addItem(selSec.id)} disabled={selSec.items.length >= 24}><Plus size={14} /> Add card</button>
                  </div>
                )}
                <div className="row gap-8">
                  <button type="button" className="ed-btn ghost" onClick={() => ops.sectionAction(selSec.id, 'duplicate')}>Duplicate</button>
                  <button type="button" className="ed-btn ghost" onClick={() => ops.sectionAction(selSec.id, 'toggle')}>{selSec.hidden ? 'Show' : 'Hide'}</button>
                  <button type="button" className="ed-btn danger" onClick={() => ops.sectionAction(selSec.id, 'delete')}><Trash2 size={14} /> Delete</button>
                </div>
              </div>
            )}
          </aside>
        )}
      </div>
    </div>
  );
}
