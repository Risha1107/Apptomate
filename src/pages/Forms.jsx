import { Children, cloneElement, isValidElement, useRef, useState } from 'react';
import { AlertCircle } from 'lucide-react';
import { Btn, Icon, IconTile } from '../components/ui.jsx';

// Review build: forms validate and show the original confirmation, but nothing is sent.
// The live site posts to Web3Forms behind Cloudflare Turnstile; wire that back up at build time.

function Field({ id, label, error, full, children }) {
  const errId = `${id}-err`;
  // the control itself carries the error state, so screen readers announce it on focus
  const control = Children.map(children, c =>
    isValidElement(c) ? cloneElement(c, { 'aria-invalid': error ? true : undefined, 'aria-describedby': error ? errId : undefined }) : c
  );
  return (
    <div className={`field ${full ? 'field--full' : ''} ${error ? 'has-err' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {control}
      {error && (
        <span className="err" id={errId}>
          <AlertCircle size={15} strokeWidth={2.2} aria-hidden="true" />
          {error}
        </span>
      )}
    </div>
  );
}

/** After a failed submit, move focus to the first field that needs fixing. */
const focusFirstError = form => window.requestAnimationFrame(() => form?.querySelector('[aria-invalid="true"]')?.focus());

/** The confirmation is announced and takes focus, so nobody is left on a vanished button. */
function Done({ children }) {
  return (
    <div className="form-done" role="status">
      <IconTile name="ph-check-circle" />
      <h3 className="h2" tabIndex={-1} ref={el => el?.focus({ preventScroll: true })}>Thank You!</h3>
      {children}
    </div>
  );
}

const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

const INTERESTS = ['Digital Engineering', 'Artificial Intelligence', 'Cloud', 'Engineering', 'Other'];

export function ContactForm() {
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState({});
  const [interest, setInterest] = useState('');
  const submit = e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const next = {};
    if (!f.first?.trim()) next.first = 'First name is required';
    if (!f.last?.trim()) next.last = 'Last name is required';
    if (!emailOk(f.email || '')) next.email = 'Enter a valid email';
    if (!f.message?.trim()) next.message = 'Message is required';
    setErr(next);
    if (Object.keys(next).length) return focusFirstError(e.currentTarget);
    if (busy) return;
    setBusy(true);
    window.setTimeout(() => { setBusy(false); setDone(true); }, 900);
  };
  if (done) {
    return (
      <Done>
        <p className="body">Your message has been sent successfully. Our team will get back to you shortly.</p>
        <button className="link link--accent" onClick={() => { setDone(false); setInterest(''); }}>Send another message</button>
      </Done>
    );
  }
  return (
    <form className="form ct-form" onSubmit={submit} noValidate>
      <Field id="c-first" label="First name *" error={err.first}><input id="c-first" name="first" placeholder="John" autoComplete="given-name" /></Field>
      <Field id="c-last" label="Last name *" error={err.last}><input id="c-last" name="last" placeholder="Doe" autoComplete="family-name" /></Field>
      <Field id="c-email" label="Work email *" error={err.email} full><input id="c-email" name="email" type="email" placeholder="john@company.com" autoComplete="email" /></Field>
      <Field id="c-company" label="Company"><input id="c-company" name="company" placeholder="Company name" autoComplete="organization" /></Field>
      <Field id="c-phone" label="Phone"><input id="c-phone" name="phone" type="tel" placeholder="+1 (555) 000-0000" autoComplete="tel" /></Field>
      <fieldset className="field field--full ct-pick">
        <legend className="label">I&apos;m interested in</legend>
        <div className="ct-pills">
          {INTERESTS.map(o => (
            <label key={o} className={`ct-pill ${interest === o ? 'is-on' : ''}`}>
              <input type="radio" name="service" value={o} checked={interest === o} onChange={() => setInterest(o)} />
              {o}
            </label>
          ))}
        </div>
      </fieldset>
      <Field id="c-msg" label="Message *" error={err.message} full><textarea id="c-msg" name="message" placeholder="Tell us about your project..." /></Field>
      <div className="field--full">
        <Btn type="submit" magnet={false} disabled={busy} aria-busy={busy || undefined} className="ct-submit">{busy ? 'Sending...' : 'Send message'}</Btn>
      </div>
    </form>
  );
}

const EXPERTISE = ['Full Stack Development', 'Frontend Engineering', 'Backend Engineering', 'AI / Machine Learning', 'Cloud & DevOps', 'Data Engineering & Analytics', 'UI/UX Design', 'Quality Engineering', 'Project Management', 'Other'];

export function CareersForm() {
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [file, setFile] = useState(null);
  const [drag, setDrag] = useState(false);
  const [err, setErr] = useState({});
  const [area, setArea] = useState('');
  const input = useRef(null);

  const pick = f => {
    if (!f) return;
    const okType = /\.(pdf|doc|docx)$/i.test(f.name);
    if (!okType) return setErr(e => ({ ...e, file: 'Only PDF or DOC/DOCX files are allowed.' }));
    if (f.size > 10 * 1024 * 1024) return setErr(e => ({ ...e, file: 'File must be under 10MB.' }));
    setErr(e => ({ ...e, file: undefined }));
    setFile(f);
  };
  const submit = e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const next = {};
    if (!f.first?.trim()) next.first = 'First name is required';
    if (!f.last?.trim()) next.last = 'Last name is required';
    if (!emailOk(f.email || '')) next.email = 'Enter a valid email';
    if (!f.phone?.trim()) next.phone = 'Phone number is required';
    if (!f.expertise) next.expertise = 'Select your area of expertise';
    setErr(next);
    if (Object.keys(next).length) return focusFirstError(e.currentTarget);
    if (busy) return;
    setBusy(true);
    window.setTimeout(() => { setBusy(false); setDone(true); }, 1100);
  };
  if (done) {
    return (
      <Done>
        <p className="body">Your profile {file ? 'and resume have' : 'has'} been submitted successfully.</p>
        <p className="body">Our team will review your application and reach out when opportunities match your expertise.</p>
        <button className="link link--accent" onClick={() => { setDone(false); setFile(null); setArea(''); }}>Submit another profile</button>
      </Done>
    );
  }
  return (
    <form className="form ct-form" onSubmit={submit} noValidate>
      <Field id="j-first" label="First name *" error={err.first}><input id="j-first" name="first" placeholder="John" autoComplete="given-name" /></Field>
      <Field id="j-last" label="Last name *" error={err.last}><input id="j-last" name="last" placeholder="Doe" autoComplete="family-name" /></Field>
      <Field id="j-email" label="Email *" error={err.email}><input id="j-email" name="email" type="email" placeholder="john@email.com" autoComplete="email" /></Field>
      <Field id="j-phone" label="Phone number *" error={err.phone}><input id="j-phone" name="phone" type="tel" placeholder="+1 (555) 000-0000" autoComplete="tel" /></Field>
      <fieldset className={`field field--full ct-pick ${err.expertise ? 'has-err' : ''}`} aria-describedby={err.expertise ? 'j-exp-err' : undefined}>
        <legend className="label">Area of expertise *</legend>
        <div className="ct-pills">
          {EXPERTISE.map(o => (
            <label key={o} className={`ct-pill ${area === o ? 'is-on' : ''}`}>
              <input type="radio" name="expertise" value={o} checked={area === o} onChange={() => setArea(o)} aria-invalid={err.expertise ? true : undefined} />
              {o}
            </label>
          ))}
        </div>
        {err.expertise && <span className="err" id="j-exp-err"><AlertCircle size={15} strokeWidth={2.2} aria-hidden="true" />{err.expertise}</span>}
      </fieldset>
      <Field id="j-file" label="Resume (PDF or DOC, up to 10MB)" error={err.file} full>
        <div
          className={`upload ${drag ? 'is-drag' : ''}`}
          role="button"
          tabIndex={0}
          onClick={() => input.current?.click()}
          onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && input.current?.click()}
          onDragOver={e => { e.preventDefault(); setDrag(true); }}
          onDragLeave={() => setDrag(false)}
          onDrop={e => { e.preventDefault(); setDrag(false); pick(e.dataTransfer.files?.[0]); }}
        >
          <Icon name="ph-upload" />
          {file ? (
            <b>{file.name} — {Math.round(file.size / 1024)} KB — ready to upload</b>
          ) : (
            <>
              <b>Click to upload your resume</b>
              <span>PDF, DOC, DOCX — max 10MB</span>
            </>
          )}
          <input ref={input} id="j-file" type="file" accept=".pdf,.doc,.docx" hidden onChange={e => pick(e.target.files?.[0])} />
        </div>
      </Field>
      <Field id="j-msg" label="A short note" full><textarea id="j-msg" name="message" placeholder="A few lines about you and the kind of work you're looking for..." /></Field>
      <div className="field--full">
        <Btn type="submit" magnet={false} disabled={busy} aria-busy={busy || undefined} className="ct-submit">{busy ? 'Submitting...' : 'Submit profile'}</Btn>
      </div>
    </form>
  );
}
