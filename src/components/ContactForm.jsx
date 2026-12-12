import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CircleCheck, CircleAlert, LoaderCircle, Send } from 'lucide-react';
import { sendContact } from '../lib/api';
import { EMPTY_FORM, INTERESTS, validateContact } from '../lib/validate';
import { COMPANY } from '../lib/site';

const DOTS = { 'CLC One': '#5b8cff', FranchiseX: '#2dd4bf', Both: '#a5b4fc', 'General Enquiry': '#94a3b8' };

function Field({ id, label, required, error, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>
        {label}
        {required && <span className="req" aria-hidden="true">*</span>}
      </label>
      {children}
      {error && (
        <span id={`${id}-err`} className="field-error" role="alert">{error}</span>
      )}
    </div>
  );
}

export default function ContactForm({ defaultInterest = '' }) {
  const [f, setF] = useState({ ...EMPTY_FORM, interest: INTERESTS.includes(defaultInterest) ? defaultInterest : '' });
  const [errors, setErrors] = useState({});
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | sending | done | error
  const [serverMsg, setServerMsg] = useState('');
  const [hp, setHp] = useState(''); // honeypot
  const busy = useRef(false);
  const formRef = useRef(null);

  const set = (k) => (e) => {
    const next = { ...f, [k]: e.target.value };
    setF(next);
    if (tried) setErrors(validateContact(next));
  };
  const pick = (v) => {
    const next = { ...f, interest: v };
    setF(next);
    if (tried) setErrors(validateContact(next));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (busy.current) return; // no duplicate submissions
    setTried(true);
    const errs = validateContact(f);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = formRef.current?.querySelector(`[name="${Object.keys(errs)[0]}"]`);
      first && first.focus();
      return;
    }
    busy.current = true;
    setStatus('sending');
    setServerMsg('');
    try {
      await sendContact({ ...f, website: hp, page: window.location.pathname });
      setStatus('done');
    } catch (err) {
      setStatus('error');
      setServerMsg(err.message || 'Something went wrong. Please try again.');
      if (err.fields) setErrors(err.fields);
    } finally {
      busy.current = false;
    }
  };

  const reset = () => {
    setF(EMPTY_FORM);
    setErrors({});
    setTried(false);
    setStatus('idle');
  };

  const inputProps = (k) => ({
    id: `c-${k}`,
    name: k,
    value: f[k],
    onChange: set(k),
    className: 'input',
    'aria-invalid': errors[k] ? 'true' : 'false',
    'aria-describedby': errors[k] ? `c-${k}-err` : undefined,
    disabled: status === 'sending',
  });

  return (
    <div className="form-card">
      <AnimatePresence mode="wait" initial={false}>
        {status === 'done' ? (
          <motion.div key="done" role="status" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="stack gap-16 center" style={{ minHeight: 480, justifyContent: 'center', textAlign: 'center' }}>
            <span style={{ width: 72, height: 72, borderRadius: '50%', background: 'rgba(45,212,191,.14)', color: '#5eead4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <CircleCheck size={36} aria-hidden="true" />
            </span>
            <h2 className="h3" style={{ fontSize: 28 }}>Thank you — your message has been sent</h2>
            <p className="body" style={{ maxWidth: 440 }}>
              We have your enquiry about <strong style={{ color: '#eaf0fa' }}>{f.interest}</strong>. Our team will get back to you at <strong style={{ color: '#eaf0fa' }}>{f.email}</strong>.
            </p>
            <button type="button" className="btn btn-ghost" onClick={reset}>Send another message</button>
          </motion.div>
        ) : (
          <motion.form key="form" ref={formRef} onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="stack gap-20" aria-describedby="form-note">
            <div className="stack" style={{ gap: 4 }}>
              <h2 className="h3" style={{ fontSize: 24 }}>Send us a message</h2>
              <span id="form-note" className="small">Fields marked <span style={{ color: 'var(--amber)' }}>*</span> are required.</span>
            </div>

            {status === 'error' && (
              <div className="alert warn" role="alert">
                <CircleAlert size={18} aria-hidden="true" style={{ flex: 'none', marginTop: 1 }} />
                <span>
                  {serverMsg} You can also email <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
                </span>
              </div>
            )}

            {/* honeypot — hidden from people and screen readers */}
            <div className="hp-field" aria-hidden="true">
              <label htmlFor="c-website">Website</label>
              <input id="c-website" name="website" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
            </div>

            <div className="grid-auto" style={{ '--min': '240px', '--gap': '18px' }}>
              <Field id="c-name" label="Full name" required error={errors.name}>
                <input type="text" autoComplete="name" placeholder="Your full name" maxLength={120} required {...inputProps('name')} />
              </Field>
              <Field id="c-email" label="Email address" required error={errors.email}>
                <input type="email" autoComplete="email" inputMode="email" placeholder="you@company.com" maxLength={160} required {...inputProps('email')} />
              </Field>
              <Field id="c-phone" label="Phone number" required error={errors.phone}>
                <input type="tel" autoComplete="tel" inputMode="tel" placeholder="10-digit mobile number" maxLength={20} required {...inputProps('phone')} />
              </Field>
              <Field id="c-company" label="Company / organisation" error={errors.company}>
                <input type="text" autoComplete="organization" placeholder="Optional" maxLength={160} {...inputProps('company')} />
              </Field>
            </div>

            <fieldset style={{ margin: 0, padding: 0, border: 0 }}>
              <legend className="field" style={{ padding: 0, marginBottom: 10 }}>
                <span>Interested in<span className="req" aria-hidden="true">*</span></span>
              </legend>
              <div className="opt-grid" role="radiogroup" aria-label="Interested in" aria-describedby={errors.interest ? 'c-interest-err' : undefined}>
                {INTERESTS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    role="radio"
                    name={v === INTERESTS[0] ? 'interest' : undefined}
                    className="opt"
                    aria-checked={f.interest === v}
                    onClick={() => pick(v)}
                    disabled={status === 'sending'}
                  >
                    <span className="dot" style={{ background: DOTS[v] }} aria-hidden="true" />
                    {v}
                  </button>
                ))}
              </div>
              {errors.interest && <span id="c-interest-err" className="field-error" role="alert" style={{ display: 'block', marginTop: 8 }}>{errors.interest}</span>}
            </fieldset>

            <Field id="c-subject" label="Subject" required error={errors.subject}>
              <input type="text" placeholder="e.g. CLC One walkthrough for our sales team" maxLength={200} required {...inputProps('subject')} />
            </Field>
            <Field id="c-message" label="Message" required error={errors.message}>
              <textarea placeholder="Tell us a little about what you need" maxLength={5000} required {...inputProps('message')} />
            </Field>

            <div className="row gap-16" style={{ justifyContent: 'space-between' }}>
              <span className="small" style={{ maxWidth: 320, lineHeight: 1.5, fontSize: 12.5 }}>
                By sending this form you agree that Career Lab Consulting may contact you about your enquiry, as described in our <Link to="/privacy-policy">Privacy Policy</Link>.
              </span>
              <button type="submit" className="btn btn-primary btn-lg" disabled={status === 'sending'} aria-busy={status === 'sending'}>
                {status === 'sending' ? (
                  <>
                    <LoaderCircle size={18} className="spin" aria-hidden="true" /> Sending…
                  </>
                ) : (
                  <>
                    Send message <Send size={17} aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
