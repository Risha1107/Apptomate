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

/** Thin announcement strip above the header; dismissible for the session. */
function TnBar() {
  const [open, setOpen] = useState(() => sessionStorage.getItem('tnBar') !== 'off');
  if (!open) return null;
  const s = H.caseStudies[0];
  return (
    <div className="tn-bar" role="region" aria-label="Announcement">
      <p>New case study: {s.title}. <a href={'#' + s.link}>Read how we did it.</a></p>
      <button type="button" aria-label="Dismiss announcement" onClick={() => { sessionStorage.setItem('tnBar', 'off'); setOpen(false); }}>×</button>
    </div>
  );
}

/** Wide photo with an interface card, and tabs below that advance on their own. */
function CapTabs({ list, photo }) {
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  useEffect(() => {
    if (paused || reduce) return undefined;
    const id = setTimeout(() => setCur(c => (c + 1) % list.length), 6000);
    return () => clearTimeout(id);
  }, [cur, paused, reduce, list.length]);
  const c = list[cur];
  return (
    <div className="tn-tabs" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="tn-stage">
        <img src={photo} alt="" loading="lazy" />
        <div className="tn-ui tn-ui--b" key={c.title} aria-hidden="true">
          <div className="tn-ui-row"><b>{c.title}</b><span>{(CAP_COPY[c.title] || c.description).split(',')[0]}</span></div>
          {c.items.slice(0, 4).map(it => (
            <div key={it} className="tn-ui-check"><Check size={13} strokeWidth={2.6} />{it}</div>
          ))}
          <div className="tn-ui-foot">{c.items.length} services · <span>Onshore team</span></div>
        </div>
      </div>
      <div className="tn-cols" role="tablist" aria-label="Capabilities">
        {list.map((x, i) => (
          <div key={x.title} className={`tn-tab${i === cur ? ' is-on' : ''}${paused ? ' is-paused' : ''}`}>
            <button type="button" role="tab" aria-selected={i === cur} onClick={() => setCur(i)}>
              <span className="tn-tab-bar"><i key={i === cur ? cur : 'x'} /></span>
              <span className="tn-tab-t">{x.title}</span>
              <span className="tn-tab-d">{CAP_COPY[x.title] || x.description}</span>
            </button>
            <a className="tn-tab-link" href={'#' + (SERVICE_PATH[x.title] || '/services')} tabIndex={i === cur ? 0 : -1}>Learn more <ArrowRight size={14} /></a>
          </div>
        ))}
      </div>
    </div>
  );
}

const PH = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2000&q=75`;
const HERO_PHOTO = PH('1600880292203-757bb62b4baf');
const WORK_PHOTO = PH('1552664730-d307ca884978');
const TEAM_PHOTO = PH('1522071820081-009f0129c71c');

export default function Home() {
  const stats = C.about.stats;
  return (
    <>
      {/* Full-bleed photo hero, thin serif headline bottom-left */}
      <TnBar />
      <section className="tn-hero" aria-label="Your onshore partner for digital engineering, AI, cloud, data, and DevOps">
        <img className="tn-hero-img" src={HERO_PHOTO} alt="" />
        <div className="wrap tn-hero-in">
          <h1 className="tn-hero-title" data-reveal="load">
            Your Onshore Partner for <span className="tn-rot"><WordRotator words={['Digital Engineering', 'AI', 'Cloud', 'Data', 'DevOps']} label="digital engineering, AI, cloud, data, and DevOps" /></span>
          </h1>
          <p className="tn-hero-intro" data-reveal="load">Our onshore engineers design, build, and run your digital products, from cloud and data to AI, so your teams ship sooner.</p>
          <div className="tn-actions" data-reveal="load">
            <Btn to="/contact">Let&apos;s Talk</Btn>
          </div>
        </div>
      </section>

      {/* Logo grid on sand */}
      <section className="sec light tv-logos tn-logos">
        <div className="wrap">
          <ul className="tv-logo-grid">
            {H.clients.map(c => <li key={c.name} title={c.name}><LogoTile c={c} /></li>)}
          </ul>
        </div>
      </section>

      {/* One partner: heading left, wide photo with interface cards over it, four columns below */}
      <section className="sec light tn-platform">
        <div className="wrap">
          <div className="tn-head">
            <h2 className="tn-h2">Our Capabilities</h2>
            <p>End-to-end technology services that transform your business and keep it growing.</p>
            <Btn to="/services">Explore Services</Btn>
          </div>
          <CapTabs list={H.capabilities} photo={WORK_PHOTO} />
        </div>
      </section>

      {/* Cocoa band: delivery approach as one product card flanked by two faded ones */}
      <section className="sec sec--navy tn-dark">
        <div className="wrap">
          <div className="tn-head tn-head--center">
            <h2 className="tn-h2">Our Delivery Approach</h2>
            <p>We combine strong engineering practices with modern development tools and intelligent workflows to deliver scalable, high-quality digital solutions efficiently.</p>
          </div>
          <div className="tn-panels" aria-hidden="true">
            <div className="tn-panel tn-panel--side">
              <p className="tn-panel-k">Business outcomes</p>
              {H.outcomes.slice(0, 3).map(o => <div key={o.text} className="tn-panel-line"><span>{o.text}</span><em>Focus</em></div>)}
            </div>
            <div className="tn-panel tn-panel--main">
              <div className="tn-panel-top"><b>Engagement plan</b><span className="tn-badge">Onshore team</span></div>
              {H.approach.map((s, i) => (
                <div key={s.title} className="tn-panel-step" style={{ '--i': i }}>
                  <span className="tn-dot"><Check size={12} strokeWidth={3} /></span>
                  <span className="tn-panel-step-t"><b>{s.title}</b><small>{s.description.split('. ')[0].split(',')[0]}</small></span>
                </div>
              ))}
              <div className="tn-panel-foot"><span>Start a project</span><ArrowRight size={15} /></div>
            </div>
            <div className="tn-panel tn-panel--side">
              <p className="tn-panel-k">Business outcomes</p>
              {H.outcomes.slice(3, 6).map(o => <div key={o.text} className="tn-panel-line"><span>{o.text}</span><em>Focus</em></div>)}
            </div>
          </div>
          <div className="tn-center"><Btn to="/contact">Start a Conversation</Btn></div>
        </div>
      </section>

      {/* Outcomes on a dotted field with a warm glow, nodes joined by dashed lines */}
      <section className="sec light tn-flow">
        <div className="wrap">
          <div className="tn-head">
            <h2 className="tn-h2">Driving Real Business Outcomes</h2>
            <p>We help organizations modernize their technology, put their data to work, and build digital platforms that scale, with results you can measure.</p>
          </div>
          <ul className="tn-nodes">
            {H.outcomes.map((o, i) => (
              <li key={o.text} className="tn-node" style={{ '--i': i }}>
                <span className="tn-node-ico"><Icon name={o.icon} /></span>{o.text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="tn-rib" aria-hidden="true" />

      {/* Results: heading left with a button, photo case cards */}
      <section className="sec light tn-results" data-nav-cutoff>
        <div className="wrap">
          <div className="tn-head">
            <h2 className="tn-h2">Real-World Impact</h2>
            <p>Explore how we&apos;ve helped organizations transform and achieve measurable results.</p>
            <Btn to="/case-studies">See All Case Studies</Btn>
          </div>
          <ul className="tn-cases">
            {H.caseStudies.map((s, i) => (
              <li key={s.title}>
                <a className="tn-case" href={'#' + s.link}>
                  <img src={s.image} alt="" loading="lazy" />
                  <span className="tn-case-k">Case study {pad2(i + 1)}</span>
                  <span className="tn-case-body">
                    <b>{s.title}</b>
                    <span>{s.summary}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Global footprint: text and divided stats left, photo right */}
      <section className="sec light-3 tn-network">
        <div className="wrap tn-network-in">
          <div>
            <h2 className="tn-h2">A global IT and software consulting company</h2>
            <p className="tn-network-text">With roots dating back to 2009, Apptomate brings conventional and digital solutions to diversified businesses across the planet.</p>
            <ul className="tn-stats">
              {stats.slice(0, 3).map(s => (
                <li key={s.label}><b>{s.value}</b><span>{s.label}</span></li>
              ))}
            </ul>
          </div>
          <img className="tn-network-img" src={TEAM_PHOTO} alt="" loading="lazy" />
        </div>
      </section>

      {/* Terracotta closing band that runs into the footer */}
      <section className="tn-close">
        <div className="wrap">
          <h2 className="tn-close-title">Let&apos;s Build the Future Together.<br />Partner with Apptomate.</h2>
          <Btn to="/contact" variant="light">Contact Us</Btn>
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
