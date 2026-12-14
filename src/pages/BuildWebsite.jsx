import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Building2, Palette, Globe, LayoutTemplate, UserRound, ImagePlus, X, Plus, LoaderCircle, CircleAlert, WandSparkles, Check } from 'lucide-react';
import { Seo } from '../components/ui';
import { EMPTY_PROFILE, SECTION_INFO, generateSite, shrinkImage } from '../builder/model';
import { createBuild, lastBuildId, recallKey, rememberKey } from '../builder/api';
import '../builder/builder.css';

const STEPS = [
  { key: 'business', label: 'Business', icon: Building2 },
  { key: 'brand', label: 'Logo & colours', icon: Palette },
  { key: 'domain', label: 'Domain', icon: Globe },
  { key: 'content', label: 'Pages & photos', icon: LayoutTemplate },
  { key: 'contact', label: 'Contact', icon: UserRound },
];
const OPTIONAL_SECTIONS = ['about', 'services', 'features', 'stats', 'gallery', 'team', 'testimonials', 'pricing', 'faq', 'cta'];
const PALETTES = [
  ['#2563eb', '#f59e0b'],
  ['#0f766e', '#f97316'],
  ['#7c3aed', '#ec4899'],
  ['#be123c', '#facc15'],
  ['#15803d', '#0ea5e9'],
  ['#111827', '#d4a017'],
];
const DOMAIN_RX = /^(?=.{4,253}$)(?!-)([a-z0-9-]{1,63}(?<!-)\.)+[a-z]{2,24}$/;
const cleanDomain = (v) => String(v || '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '').replace(/^www\./, '');
const phoneOk = (v) => {
  const d = String(v || '').replace(/\D/g, '');
  return d.length >= 7 && d.length <= 15;
};

function validateStep(step, f) {
  const e = {};
  if (step === 0) {
    if (f.businessName.trim().length < 2) e.businessName = 'Please enter your business name.';
    if (f.description.trim().length < 20) e.description = 'Please describe your business in at least 20 characters.';
  }
  if (step === 2) {
    const d = cleanDomain(f.domain);
    if (f.hasDomain && !d) e.domain = 'Please enter the domain you own.';
    else if (d && !DOMAIN_RX.test(d)) e.domain = 'Please enter a domain like mybusiness.com';
  }
  if (step === 4) {
    if (f.ownerName.trim().length < 2) e.ownerName = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Please enter a valid email address.';
    if (!phoneOk(f.phone)) e.phone = 'Please enter a valid phone number.';
    if (f.whatsapp && !phoneOk(f.whatsapp)) e.whatsapp = 'Please enter a valid WhatsApp number.';
    for (const [k, v] of Object.entries(f.socials || {})) if (v && !/^https?:\/\/\S+$/i.test(v)) e[`socials.${k}`] = 'Use the full address, starting with https://';
  }
  return e;
}
const STEP_OF = { businessName: 0, description: 0, tagline: 0, industry: 0, logo: 1, domain: 2, ownerName: 4, email: 4, phone: 4, whatsapp: 4 };

function Field({ id, label, required, error, hint, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>
        {label}
        {required && <span className="req" aria-hidden="true">*</span>}
      </label>
      {children}
      {hint && !error && <span className="small">{hint}</span>}
      {error && <span className="field-error" role="alert">{error}</span>}
    </div>
  );
}

export default function BuildWebsite() {
  const [step, setStep] = useState(0);
  const [f, setF] = useState(EMPTY_PROFILE);
  const [errors, setErrors] = useState({});
  const [serviceText, setServiceText] = useState('');
  const [busy, setBusy] = useState(false);
  const [imgBusy, setImgBusy] = useState(false);
  const [serverMsg, setServerMsg] = useState('');
  const [hp, setHp] = useState('');
  const [resume, setResume] = useState('');
  const navigate = useNavigate();
  const top = useRef(null);

  useEffect(() => {
    const id = lastBuildId();
    if (id && recallKey(id)) setResume(id);
  }, []);

  const set = (k, v) => setF((o) => ({ ...o, [k]: v }));
  const inp = (k) => ({ id: `bw-${k}`, name: k, value: f[k], onChange: (e) => set(k, e.target.value), 'aria-invalid': errors[k] ? 'true' : undefined, className: 'input' });

  const go = (n) => {
    if (n > step) {
      const e = validateStep(step, f);
      setErrors(e);
      if (Object.keys(e).length) return;
    }
    setErrors({});
    setStep(n);
    top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const addService = () => {
    const parts = serviceText.split(',').map((s) => s.trim()).filter(Boolean);
    if (!parts.length) return;
    set('services', [...f.services, ...parts].slice(0, 20));
    setServiceText('');
  };

  const pickLogo = async (file) => {
    if (!file) return;
    setImgBusy(true);
    try {
      set('logo', await shrinkImage(file, { max: 480, keepAlpha: true, quality: 0.9 }));
      setErrors((e) => ({ ...e, logo: undefined }));
    } catch (err) {
      setErrors((e) => ({ ...e, logo: err.message }));
    }
    setImgBusy(false);
  };
  const pickImages = async (files) => {
    const list = Array.from(files || []).slice(0, 8 - f.images.length);
    if (!list.length) return;
    setImgBusy(true);
    const out = [];
    for (const file of list) {
      try {
        out.push(await shrinkImage(file, { max: 1400 }));
      } catch (err) {
        setErrors((e) => ({ ...e, images: err.message }));
      }
    }
    setF((o) => ({ ...o, images: [...o.images, ...out].slice(0, 8) }));
    setImgBusy(false);
  };

  const submit = async () => {
    const e = validateStep(4, f);
    setErrors(e);
    if (Object.keys(e).length) return;
    setBusy(true);
    setServerMsg('');
    const profile = { ...f, domain: cleanDomain(f.domain), services: f.services.length ? f.services : serviceText.split(',').map((s) => s.trim()).filter(Boolean) };
    try {
      const site = generateSite(profile);
      const r = await createBuild(profile, site, hp);
      rememberKey(r.result.id, r.result.key);
      navigate(`/build-website/edit/${r.result.id}#k=${r.result.key}`);
    } catch (err) {
      setBusy(false);
      setServerMsg(err.message);
      if (err.fields) {
        setErrors(err.fields);
        const first = Object.keys(err.fields)[0];
        if (first && STEP_OF[first] !== undefined) setStep(STEP_OF[first]);
      }
    }
  };

  const S = STEPS[step];
  return (
    <>
      <Seo title="Build your website" description="Tell us about your business — get a ready website with your logo, colours and domain, then arrange every section and card with drag and drop." path="/build-website" />
      <section className="section bw-page" ref={top}>
        <div className="grid-bg" aria-hidden="true" />
        <div className="container container-narrow stack gap-32" style={{ position: 'relative' }}>
          <div className="section-head center">
            <p className="eyebrow">Build your website</p>
            <h1 className="h2">Your website, made from your details</h1>
            <p className="lead">Fill in your requirements. We make a first version with your logo, colours and domain at once — then you move every section and card with drag and drop, and save. Our team checks it and makes it live for you.</p>
            {resume && (
              <p className="small">
                You started a website on this device. <Link to={`/build-website/edit/${resume}`}>Continue editing it</Link>
              </p>
            )}
          </div>

          <ol className="bw-steps" aria-label="Steps">
            {STEPS.map((s, i) => (
              <li key={s.key} className={i === step ? 'on' : i < step ? 'done' : ''}>
                <button type="button" onClick={() => (i < step ? go(i) : undefined)} disabled={i > step} aria-current={i === step ? 'step' : undefined}>
                  <span className="bw-step-dot">{i < step ? <Check size={14} /> : i + 1}</span>
                  <span className="bw-step-label">{s.label}</span>
                </button>
              </li>
            ))}
          </ol>

          <div className="form-card stack gap-24">
            <h2 className="h3 row gap-12"><S.icon size={22} aria-hidden="true" /> {S.label}</h2>

            {step === 0 && (
              <div className="bw-grid">
                <Field id="bw-businessName" label="Business name" required error={errors.businessName}>
                  <input {...inp('businessName')} maxLength={120} placeholder="e.g. Sharma Dental Clinic" autoComplete="organization" />
                </Field>
                <Field id="bw-industry" label="Type of business" hint="e.g. Clinic, Restaurant, Coaching, Salon, Shop">
                  <input {...inp('industry')} maxLength={80} placeholder="What kind of business is it?" />
                </Field>
                <Field id="bw-tagline" label="Tagline" hint="One short line — it becomes your main title">
                  <input {...inp('tagline')} maxLength={200} placeholder="e.g. Gentle dental care for the whole family" />
                </Field>
                <Field id="bw-city" label="City">
                  <input {...inp('city')} maxLength={80} placeholder="e.g. Gurugram" />
                </Field>
                <div className="bw-span">
                  <Field id="bw-description" label="About your business" required error={errors.description} hint="What you do, for whom, since when — this becomes your About section">
                    <textarea {...inp('description')} className="input textarea" rows={5} maxLength={3000} />
                  </Field>
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="stack gap-24">
                <div className="bw-logo-row">
                  <div className="bw-logo-box">{f.logo ? <img src={f.logo} alt="Your logo" /> : <ImagePlus size={30} aria-hidden="true" />}</div>
                  <div className="stack gap-8">
                    <b>Your logo</b>
                    <span className="small">PNG with a transparent background works best. It goes in the top bar and the footer.</span>
                    <div className="row gap-8">
                      <label className="btn btn-ghost btn-sm">
                        {f.logo ? 'Change logo' : 'Upload logo'}
                        <input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={(e) => pickLogo(e.target.files?.[0])} />
                      </label>
                      {f.logo && <button type="button" className="btn btn-text btn-sm" onClick={() => set('logo', '')}>Remove</button>}
                    </div>
                    {errors.logo && <span className="field-error" role="alert">{errors.logo}</span>}
                  </div>
                </div>

                <div className="stack gap-12">
                  <b>Brand colours</b>
                  <div className="row gap-12">
                    {PALETTES.map(([a, b]) => (
                      <button key={a} type="button" className={`bw-swatch${f.colors.primary === a && f.colors.accent === b ? ' on' : ''}`} onClick={() => set('colors', { primary: a, accent: b })} aria-label={`Colours ${a} and ${b}`}>
                        <span style={{ background: a }} />
                        <span style={{ background: b }} />
                      </button>
                    ))}
                  </div>
                  <div className="row gap-24">
                    <label className="bw-color">Main colour <input type="color" value={f.colors.primary} onChange={(e) => set('colors', { ...f.colors, primary: e.target.value })} /></label>
                    <label className="bw-color">Second colour <input type="color" value={f.colors.accent} onChange={(e) => set('colors', { ...f.colors, accent: e.target.value })} /></label>
                  </div>
                </div>

                <div className="bw-grid">
                  <div className="stack gap-8">
                    <b>Look</b>
                    <div className="row gap-8" role="radiogroup" aria-label="Look">
                      {[['light', 'Light'], ['dark', 'Dark']].map(([v, l]) => (
                        <button key={v} type="button" role="radio" aria-checked={f.theme === v} className={`chip bw-chip${f.theme === v ? ' on' : ''}`} onClick={() => set('theme', v)}>{l}</button>
                      ))}
                    </div>
                  </div>
                  <div className="stack gap-8">
                    <b>Font style</b>
                    <div className="row gap-8" role="radiogroup" aria-label="Font style">
                      {[['modern', 'Modern'], ['classic', 'Classic'], ['friendly', 'Friendly']].map(([v, l]) => (
                        <button key={v} type="button" role="radio" aria-checked={f.font === v} className={`chip bw-chip${f.font === v ? ' on' : ''}`} onClick={() => set('font', v)}>{l}</button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="stack gap-20">
                <div className="row gap-8" role="radiogroup" aria-label="Domain">
                  <button type="button" role="radio" aria-checked={f.hasDomain} className={`chip bw-chip${f.hasDomain ? ' on' : ''}`} onClick={() => set('hasDomain', true)}>I already have a domain</button>
                  <button type="button" role="radio" aria-checked={!f.hasDomain} className={`chip bw-chip${!f.hasDomain ? ' on' : ''}`} onClick={() => set('hasDomain', false)}>I need a new domain</button>
                </div>
                <Field
                  id="bw-domain"
                  label={f.hasDomain ? 'Your domain' : 'Domain you would like (optional)'}
                  required={f.hasDomain}
                  error={errors.domain}
                  hint={f.hasDomain ? 'Your website will open on this address once our team connects it.' : 'We will check if it is free and help you buy it.'}
                >
                  <div className="bw-domain">
                    <span>https://</span>
                    <input {...inp('domain')} maxLength={253} placeholder="mybusiness.com" autoCapitalize="none" spellCheck="false" />
                  </div>
                </Field>
              </div>
            )}

            {step === 3 && (
              <div className="stack gap-24">
                <div className="stack gap-8">
                  <label htmlFor="bw-service" style={{ fontWeight: 600 }}>Your services or products</label>
                  <div className="row gap-8" style={{ flexWrap: 'nowrap' }}>
                    <input id="bw-service" className="input" value={serviceText} onChange={(e) => setServiceText(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addService())} placeholder="Type one and press Enter (or separate with commas)" maxLength={300} />
                    <button type="button" className="btn btn-ghost" onClick={addService}><Plus size={16} aria-hidden="true" /> Add</button>
                  </div>
                  {f.services.length > 0 && (
                    <div className="row gap-8">
                      {f.services.map((s, i) => (
                        <span key={`${s}-${i}`} className="chip">
                          {s}
                          <button type="button" className="bw-x" aria-label={`Remove ${s}`} onClick={() => set('services', f.services.filter((_, j) => j !== i))}><X size={14} /></button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="stack gap-8">
                  <b>Sections on your website</b>
                  <span className="small">Hero banner and Contact are always included. You can add, remove and move sections later too.</span>
                  <div className="bw-sections">
                    {OPTIONAL_SECTIONS.map((t) => {
                      const on = f.sectionsWanted.includes(t);
                      return (
                        <label key={t} className={`bw-sec${on ? ' on' : ''}`}>
                          <input type="checkbox" checked={on} onChange={() => set('sectionsWanted', on ? f.sectionsWanted.filter((x) => x !== t) : [...f.sectionsWanted, t])} />
                          <span>
                            <b>{SECTION_INFO[t].label}</b>
                            <small>{SECTION_INFO[t].hint}</small>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="stack gap-8">
                  <b>Photos ({f.images.length}/8)</b>
                  <span className="small">Your shop, work, products or team. The first photo becomes the banner background.</span>
                  <div className="bw-photos">
                    {f.images.map((src, i) => (
                      <div key={i} className="bw-photo">
                        <img src={src} alt={`Photo ${i + 1}`} />
                        <button type="button" aria-label={`Remove photo ${i + 1}`} onClick={() => set('images', f.images.filter((_, j) => j !== i))}><X size={14} /></button>
                      </div>
                    ))}
                    {f.images.length < 8 && (
                      <label className="bw-photo add">
                        {imgBusy ? <LoaderCircle size={22} className="spin" aria-hidden="true" /> : <ImagePlus size={22} aria-hidden="true" />}
                        <span>Add photos</span>
                        <input type="file" accept="image/png,image/jpeg,image/webp" multiple className="sr-only" onChange={(e) => pickImages(e.target.files)} />
                      </label>
                    )}
                  </div>
                  {errors.images && <span className="field-error" role="alert">{errors.images}</span>}
                </div>

                <Field id="bw-notes" label="Anything else we should know?" hint="Special pages, features, references you like…">
                  <textarea {...inp('notes')} className="input textarea" rows={3} maxLength={3000} />
                </Field>
              </div>
            )}

            {step === 4 && (
              <div className="bw-grid">
                <Field id="bw-ownerName" label="Your name" required error={errors.ownerName}>
                  <input {...inp('ownerName')} maxLength={120} autoComplete="name" />
                </Field>
                <Field id="bw-email" label="Email" required error={errors.email} hint="We send your edit link and updates here">
                  <input {...inp('email')} type="email" maxLength={160} autoComplete="email" />
                </Field>
                <Field id="bw-phone" label="Phone" required error={errors.phone} hint="Shown on your website">
                  <input {...inp('phone')} type="tel" maxLength={24} autoComplete="tel" />
                </Field>
                <Field id="bw-whatsapp" label="WhatsApp number" error={errors.whatsapp} hint="Adds a WhatsApp button to your site">
                  <input {...inp('whatsapp')} type="tel" maxLength={24} />
                </Field>
                <div className="bw-span">
                  <Field id="bw-address" label="Address">
                    <textarea {...inp('address')} className="input textarea" rows={2} maxLength={400} autoComplete="street-address" />
                  </Field>
                </div>
                <Field id="bw-hours" label="Working hours">
                  <input {...inp('hours')} maxLength={200} placeholder="e.g. Mon–Sat, 10 am – 7 pm" />
                </Field>
                <div />
                {['facebook', 'instagram', 'linkedin', 'youtube', 'x'].map((k) => (
                  <Field key={k} id={`bw-s-${k}`} label={k === 'x' ? 'X (Twitter)' : k[0].toUpperCase() + k.slice(1)} error={errors[`socials.${k}`]}>
                    <input id={`bw-s-${k}`} className="input" value={f.socials[k] || ''} onChange={(e) => set('socials', { ...f.socials, [k]: e.target.value.trim() })} placeholder="https://" maxLength={300} aria-invalid={errors[`socials.${k}`] ? 'true' : undefined} />
                  </Field>
                ))}
                {/* honeypot — hidden from people, bots fill it */}
                <input type="text" name="website" value={hp} onChange={(e) => setHp(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1 }} />
              </div>
            )}

            {serverMsg && (
              <div className="bw-alert" role="alert">
                <CircleAlert size={18} aria-hidden="true" /> {serverMsg}
              </div>
            )}

            <div className="bw-nav">
              {step > 0 ? (
                <button type="button" className="btn btn-ghost" onClick={() => go(step - 1)}>
                  <ArrowLeft size={16} aria-hidden="true" /> Back
                </button>
              ) : (
                <span />
              )}
              {step < STEPS.length - 1 ? (
                <button type="button" className="btn btn-primary" onClick={() => go(step + 1)} disabled={imgBusy}>
                  Next <ArrowRight size={16} aria-hidden="true" />
                </button>
              ) : (
                <button type="button" className="btn btn-primary btn-lg" onClick={submit} disabled={busy || imgBusy}>
                  {busy ? <LoaderCircle size={18} className="spin" aria-hidden="true" /> : <WandSparkles size={18} aria-hidden="true" />}
                  {busy ? 'Making your website…' : 'Make my website'}
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
