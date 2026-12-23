import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { C, clientLogoSvg } from '../lib/content.js';
import { outcomeOf } from '../lib/cases.js';
import { Btn, Heading, Icon, SectionHead } from '../components/ui.jsx';
import { WordRotator } from '../components/WordRotator.jsx';
import { pad2 } from '../lib/format.js';

const H = C.home;
const SERVICE_PATH = {
  'Digital Engineering': '/services/digital-engineering',
  'Artificial Intelligence': '/services/artificial-intelligence',
  Cloud: '/services/cloud',
  Engineering: '/services/engineering',
};

export default function Home() {
  const lead = H.caseStudies[0];
  const posts = C.blog.slice(0, 4);
  const startTalk = e => {
    e.preventDefault();
    const v = new FormData(e.currentTarget).get('email');
    if (v) sessionStorage.setItem('prefillEmail', String(v));
    window.location.hash = '#/contact';
  };
  return (
    <>
      {/* Hero: announcement strip, centred serif headline, email capture, service window */}
      <section className="tv-hero" aria-label="Your onshore partner for digital engineering, AI, cloud, data, and DevOps">
        <div className="tv-panel">
          <a className="tv-announce" href={'#' + lead.link}>
            <span className="tv-announce-k">Case study</span>
            <span>{lead.title}: {lead.summary.split('.')[0]}.</span>
            <ArrowRight size={15} aria-hidden="true" />
          </a>
          <div className="tv-in">
            <h1 className="tv-title" data-reveal="load">
              Your Onshore Partner for{' '}
              <span className="tv-rot"><WordRotator words={['Digital Engineering', 'AI', 'Cloud', 'Data', 'DevOps']} label="digital engineering, AI, cloud, data, and DevOps" /></span>
            </h1>
            <p className="tv-intro" data-reveal="load">Our onshore engineers design, build, and run your digital products, from cloud and data to AI, so your teams ship sooner.</p>
            <form className="tv-capture" onSubmit={startTalk} data-reveal="load">
              <label className="sr-only" htmlFor="tv-email">Work email</label>
              <input id="tv-email" name="email" type="email" placeholder="you@company.com" autoComplete="email" />
              <button type="submit">Let&apos;s Talk</button>
            </form>
          </div>
          <div className="tv-window" aria-hidden="true">
            <div className="tv-window-bar"><i /><i /><i /></div>
            <ul className="tv-rows">
              {Object.entries(CAP_COPY).map(([name, line]) => (
                <li key={name} className="tv-row">
                  <span className="tv-check"><Check size={14} strokeWidth={2.6} /></span>
                  <span className="tv-row-text"><b>{name}</b><span>{line}</span></span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Logo grid */}
      <section className="sec light tv-logos">
        <div className="wrap">
          <p className="tv-logos-k">Trusted by innovative organizations across industries</p>
          <ul className="tv-logo-grid">
            {H.clients.map(c => <li key={c.name} title={c.name}><LogoTile c={c} /></li>)}
          </ul>
        </div>
      </section>

      {/* Capabilities: stone wells with a small interface vignette, serif title and a line below */}
      <section className="sec light">
        <div className="wrap">
          <div className="tv-head tv-head--center">
            <h2 className="tv-h2">Our Capabilities</h2>
            <p>End-to-end technology services that transform your business and keep it growing.</p>
          </div>
          <ul className="tv-cards">
            {H.capabilities.map(c => (
              <li key={c.title}>
                <a className="tv-card" href={'#' + (SERVICE_PATH[c.title] || '/services')}>
                  <div className="tv-well" aria-hidden="true">
                    <ul className="tv-vig">
                      {c.items.slice(0, 3).map((it, j) => (
                        <li key={it} style={{ '--j': j }}><span className="tv-check"><Check size={12} strokeWidth={2.8} /></span>{it}</li>
                      ))}
                    </ul>
                  </div>
                  <h3 className="tv-card-title">{c.title}</h3>
                  <p className="tv-card-text">{CAP_COPY[c.title] || c.description}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec light-3">
        <div className="wrap">
          <SectionHead
            variant="center"
            eyebrow="Business Impact"
            title="Driving Real Business Outcomes"
            intro="We help organizations modernize their technology, put their data to work, and build digital platforms that scale, with results you can measure."
          />
          <Outcomes list={H.outcomes} />
        </div>
      </section>

      {/* Industries carousel on lavender */}
      <IndustryRail list={C.industriesIndex} />

      {/* Navy band: delivery approach, then case studies as photo cards */}
      <section className="sec sec--navy tv-navy">
        <div className="wrap">
          <div className="tv-head tv-head--center">
            <h2 className="tv-h2">Our Delivery Approach</h2>
            <p>We combine strong engineering practices with modern development tools and intelligent workflows to deliver scalable, high-quality digital solutions efficiently.</p>
          </div>
          <ol className="tv-steps">
            {H.approach.map((s, i) => (
              <li key={s.title} className="tv-step">
                <div className="tv-step-art" aria-hidden="true"><Icon name={s.icon} /><span>{pad2(i + 1)}</span></div>
                <h3>{s.title}</h3>
                <p>{s.description.split('. ')[0]}.</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="sec sec--navy tv-navy tv-proof" data-nav-cutoff>
        <div className="wrap">
          <div className="tv-head">
            <h2 className="tv-h2">Real-world impact</h2>
          </div>
          <ul className="tv-proof-grid">
            {H.caseStudies.map(s => (
              <li key={s.title}>
                <a className="tv-proof-card" href={'#' + s.link}>
                  <img src={s.image} alt="" loading="lazy" />
                  <span className="tv-proof-body">
                    <b>{s.title}</b>
                    <span>{s.summary}</span>
                    <em>Read case study <ArrowRight size={14} aria-hidden="true" /></em>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Resources */}
      <section className="sec light">
        <div className="wrap">
          <div className="tv-head tv-head--row">
            <h2 className="tv-h2">Latest insights</h2>
            <a className="tv-link" href="#/blog">Browse all insights <ArrowRight size={15} aria-hidden="true" /></a>
          </div>
          <ul className="tv-res">
            {posts.map(p => (
              <li key={p.slug}>
                <a className="tv-res-card" href={`#/blog/${p.slug}`}>
                  <span className="tv-res-k">Blog</span>
                  <b>{p.title}</b>
                  <em>Read more <ArrowRight size={14} aria-hidden="true" /></em>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec light-3 tv-close">
        <div className="wrap tv-close-in">
          <h2 className="tv-close-title" data-reveal>Let&apos;s Build the Future Together</h2>
          <div className="tv-close-side" data-reveal>
            <p>Partner with Apptomate to accelerate innovation and create powerful digital platforms for the digital economy.</p>
            <Btn to="/contact">Contact Us</Btn>
          </div>
        </div>
      </section>
    </>
  );
}

/** Industries as a horizontal rail of soft cards, with arrow buttons beside the heading. */
function IndustryRail({ list }) {
  const track = useRef(null);
  const [at, setAt] = useState({ start: true, end: false });
  const sync = () => {
    const el = track.current;
    if (el) setAt({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  };
  const move = d => {
    const el = track.current;
    const card = el.querySelector('li');
    el.scrollBy({ left: d * (card ? card.offsetWidth + 16 : 320) * 2, behavior: 'smooth' });
  };
  return (
    <section className="sec light-2 tv-rail-sec">
      <div className="wrap">
        <div className="tv-head tv-head--row">
          <div>
            <p className="tv-k">Industries</p>
            <h2 className="tv-h2">Built for your industry</h2>
          </div>
          <div className="tv-arrows">
            <button type="button" onClick={() => move(-1)} disabled={at.start} aria-label="Previous industries"><ArrowLeft size={18} /></button>
            <button type="button" onClick={() => move(1)} disabled={at.end} aria-label="Next industries"><ArrowRight size={18} /></button>
          </div>
        </div>
      </div>
      <ul className="tv-rail" ref={track} onScroll={sync}>
        {list.map(n => (
          <li key={n.title}>
            <a className="tv-rail-card" href={'#' + n.link}>
              <b>{n.title}</b>
              <span>{n.description}</span>
            </a>
          </li>
        ))}
      </ul>
      <div className="wrap">
        <Btn to="/industries" className="tv-rail-cta">Explore all industries</Btn>
      </div>
    </section>
  );
}

// Plain-language rewrites of the capability and outcome copy (same meaning as content.json).
const CAP_COPY = {
  'Digital Engineering': 'Modernize your technology landscape with end-to-end digital solutions, from strategy to delivery.',
  'Artificial Intelligence': 'Use AI and data to make smarter decisions and automate everyday work.',
  Cloud: 'Move to AWS, Azure, or GCP faster with proven migration strategies.',
  Engineering: 'Build quality software that scales, with modern engineering practices and a DevOps culture.',
};
const OUTCOME_COPY = {
  'Accelerate innovation': 'Turn ideas into working products sooner.',
  'Modernize legacy systems': 'Bring aging systems up to modern standards.',
  'Build AI-powered platforms': 'Put AI to work inside your products and operations.',
  'Enable cloud scalability': 'Scale capacity up or down as demand changes.',
  'Enhance digital customer experiences': 'Give customers faster, simpler digital journeys.',
  'Drive operational efficiency': 'Cut manual effort and run operations leaner.',
};
const sentence = s => s.charAt(0).toUpperCase() + s.slice(1);

/** A full-width hairline with small + marks where it crosses the section's two vertical guide lines. */
function FrameRule({ className = '' }) {
  return (
    <div className={`frame-rule ${className}`} aria-hidden="true">
      <i className="frame-cross frame-cross--l" />
      <i className="frame-cross frame-cross--r" />
    </div>
  );
}

// Short subtitle per capability, drawn from its description.
const CAP_SUB = {
  'Digital Engineering': 'From strategy to delivery',
  'Artificial Intelligence': 'Smarter decisions, automated work',
  Cloud: 'AWS, Azure, and GCP',
  Engineering: 'Quality software at scale',
};

// Card interaction: a gentle 3D tilt toward the pointer and a soft light that follows it.
const still = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function tilt(e) {
  if (e.pointerType !== 'mouse' || still()) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
  el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
  el.style.setProperty('--ry', `${((x - 0.5) * 7).toFixed(2)}deg`);
  el.style.setProperty('--rx', `${((0.5 - y) * 6).toFixed(2)}deg`);
  el.classList.add('is-tilt');
}
// After the entrance, drop the stagger delay so hover responds at once.
function shown(e) { e.currentTarget.classList.add('is-shown'); }
function untilt(e) {
  const el = e.currentTarget;
  el.classList.remove('is-tilt');
  el.style.removeProperty('--rx');
  el.style.removeProperty('--ry');
}

/** Capabilities as tall paired cards (red / black, alternating): name, subtitle, summary, a button,
 *  then the services inside as a list. */
function Capabilities({ items }) {
  return (
    <ul className="capd">
      {items.map((c, i) => {
        const tone = (i === 0 || i === 3) ? 'red' : 'dark';
        return (
          <li key={c.title} className={`capd-card capd-card--${tone}`} data-reveal style={{ '--d': `${i * 90}ms` }} onPointerEnter={shown} onTransitionEnd={e => e.propertyName === 'opacity' && shown(e)} onPointerMove={tilt} onPointerLeave={untilt}>
            <span className="capd-glow" aria-hidden="true" />
            <span className="capd-blob capd-blob--a" aria-hidden="true" />
            <span className="capd-blob capd-blob--b" aria-hidden="true" />
            <span className="capd-blob capd-blob--c" aria-hidden="true" />
            <div className="capd-head">
              <span className="capd-ico"><Icon name={c.icon} /></span>
              <h3 className="capd-title">{c.title}</h3>
              <p className="capd-sub">{CAP_SUB[c.title]}</p>
              <p className="capd-text">{CAP_COPY[c.title] || c.description}</p>
              <a className="capd-btn" href={'#' + (SERVICE_PATH[c.title] || '/services')}>Explore {c.title}<ArrowRight size={16} aria-hidden="true" /></a>
            </div>
            <ol className="capd-list">
              {c.items.map((s, k) => (
                <li key={s} style={{ '--k': k }}><span>{pad2(k + 1)}</span>{s}<ArrowRight className="capd-go" size={15} aria-hidden="true" /></li>
              ))}
            </ol>
          </li>
        );
      })}
    </ul>
  );
}

// Outcomes grouped into three themes; each links to the service that delivers it.
const OUTCOME_GROUPS = [
  { name: 'Grow faster', tone: 'red', items: ['Accelerate innovation', 'Enhance digital customer experiences'] },
  { name: 'Modernize the core', tone: 'ink', items: ['Modernize legacy systems', 'Enable cloud scalability'] },
  { name: 'Run smarter', tone: 'deep', items: ['Build AI-powered platforms', 'Drive operational efficiency'] },
];
const OUTCOME_LINK = {
  'Accelerate innovation': '/services/digital-engineering',
  'Enhance digital customer experiences': '/services/digital-engineering',
  'Modernize legacy systems': '/services/digital-engineering',
  'Enable cloud scalability': '/services/cloud',
  'Build AI-powered platforms': '/services/artificial-intelligence',
  'Drive operational efficiency': '/services/engineering',
};

/** A small stepped block of bars that fades out to the right and down; the bars draw in on reveal. */
function Bars() {
  const rows = [[1, .75, .5, .28, .1], [.75, .5, .28, .1], [.5, .28, .1], [.28, .1]];
  return (
    <span className="ocx-bars" aria-hidden="true">
      {rows.map((r, y) => (
        <span key={y}>{r.map((a, x) => <i key={x} style={{ opacity: a, '--x': x, '--y': y }} />)}</span>
      ))}
    </span>
  );
}

/** Business outcomes as ruled rows: a theme with its bar mark on the left, its outcomes in two columns. */
function Outcomes({ list }) {
  const byText = Object.fromEntries(list.map(o => [o.text, o]));
  return (
    <div className="ocx">
      {OUTCOME_GROUPS.map(g => (
        <section key={g.name} className={`ocx-row ocx-row--${g.tone}`} data-reveal>
          <div className="ocx-side">
            <h3 className="ocx-name">{g.name}</h3>
            <Bars />
          </div>
          <ul className="ocx-items">
            {g.items.filter(t => byText[t]).map(t => (
              <li key={t}>
                <h4 className="ocx-title">{sentence(t)}</h4>
                <p className="ocx-text">{OUTCOME_COPY[t]}</p>
                <a className="ocx-link" href={'#' + OUTCOME_LINK[t]}>Learn more <ArrowRight size={14} aria-hidden="true" /></a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

const caseOf = link => C.caseStudies.find(c => link.endsWith('/' + c.slug));
const CASE_SHAPES = ['hexagon', 'circle', 'diamond', 'plus', 'triangle', 'square'];

/** Case studies in a scroll-snap row with previous / next buttons. */
function CaseCarousel({ list }) {
  const track = useRef(null);
  const [at, setAt] = useState({ start: true, end: false });
  const sync = () => {
    const el = track.current;
    if (!el) return;
    setAt({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  };
  const move = d => {
    const el = track.current;
    const card = el.querySelector('.cc-card');
    el.scrollBy({ left: d * (card ? card.offsetWidth + 20 : el.clientWidth * 0.8), behavior: 'smooth' });
  };
  return (
    <div className="cc">
      <div className="cc-head">
        <SectionHead variant="center" eyebrow="Case Studies" title="Real-World Impact" intro="Explore how we've helped organizations transform and achieve measurable results." />
        <div className="cc-nav">
          <button type="button" onClick={() => move(-1)} disabled={at.start} aria-label="Previous case studies"><ArrowLeft size={18} /></button>
          <button type="button" onClick={() => move(1)} disabled={at.end} aria-label="Next case studies"><ArrowRight size={18} /></button>
        </div>
      </div>
      <ul className="cc-track" ref={track} onScroll={sync}>
        {list.map((s, i) => (
          <CaseCard key={s.title} s={s} i={i} />
        ))}
      </ul>
    </div>
  );
}

/** One case study in the Solutions card style: faint shape mark, industry pill, title, summary,
 *  its outcome as a checked line, tags, and the red arrow chip. The first card is ink. */
function CaseCard({ s, i }) {
  const cs = caseOf(s.link);
  const outcome = cs && outcomeOf(cs);
  return (
    <li className="cc-card" data-reveal style={{ '--d': `${i * 60}ms` }}>
      <a className={`sl-card cc-sl ${i === 0 ? 'sl-card--ink' : ''}`} href={'#' + s.link}>
        <span className={`sl-mark fh-shape--${CASE_SHAPES[i % CASE_SHAPES.length]}`} aria-hidden="true" />
        <span className="bl-card-topic sl-pill">{cs?.industry || 'Case study'}</span>
        <h3 className="sl-title cc-sl-title">{s.title}</h3>
        <p className="sl-sum">{s.summary}</p>
        {outcome && (
          <ul className="sl-points">
            <li><Check size={16} strokeWidth={2.4} aria-hidden="true" />{outcome}</li>
          </ul>
        )}
        {cs?.tags && <ul className="sl-tags">{cs.tags.slice(0, 3).map(x => <li key={x}>{x}</li>)}</ul>}
        <span className="bl-more">Read case study<span className="bl-more-ico" aria-hidden="true"><ArrowUpRight size={14} strokeWidth={2.2} /></span></span>
      </a>
    </li>
  );
}

/** A client logo as an inline SVG in its brand colours (no tile); it lifts slightly on hover. */
function LogoTile({ c }) {
  const svg = clientLogoSvg(c.name);
  // The markup is our own traced SVG from src/assets/client-svg, not user content.
  return svg ? <span className="logo-svg" dangerouslySetInnerHTML={{ __html: svg }} /> : <span className="logo-svg logo-svg--text">{c.name}</span>;
}

/** Closing call to action: a dusty-rose panel with the brand mark drawn large behind the headline. */
/** Closing call to action, rendered inside the top of the footer (into #foot-cta) through a portal:
 *  centred headline, short line and one button on the dark footer, framed by dashed guides.
 *  The About page keeps its own card in the page (className "cta-team"). */
export function CtaBlock({ title, text, cta = 'Contact Us', to = '/contact', secondary, className = '', lead }) {
  const [slot, setSlot] = useState(() => document.getElementById('foot-cta'));
  useEffect(() => {
    if (slot) return undefined;
    const id = requestAnimationFrame(() => setSlot(document.getElementById('foot-cta')));
    return () => cancelAnimationFrame(id);
  }, [slot]);
  // Every closing call to action renders inside the footer (About's Join Our Growing Team included).
  if (!slot) return null;
  return createPortal(
    <section className={`xc ${className}`.trim()} aria-label={title}>
      <div className="xc-wash" aria-hidden="true" />
      <div className="wrap xc-in">
        {lead}
        <Heading text={title} className="xc-title" />
        {text && <p className="xc-text">{text}</p>}
        <div className="btn-row xc-actions">
          <Btn to={to}>{cta}</Btn>
          {secondary}
        </div>
      </div>
    </section>,
    slot,
  );
}
