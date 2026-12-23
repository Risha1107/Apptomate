import SunriseScene from '../components/SunriseScene.jsx';
import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { C, clientLogoSvg } from '../lib/content.js';
import { outcomeOf } from '../lib/cases.js';
import { Btn, CardCta, Heading, Icon, SectionHead } from '../components/ui.jsx';
import { WordRotator } from '../components/WordRotator.jsx';
import { Hero } from '../components/Hero.jsx';
import { TimelineSection } from '../components/SectionLayouts.jsx';
import { pad2 } from '../lib/format.js';
import LogoLoop from '../rb/LogoLoop/LogoLoop.jsx';

const H = C.home;
const SERVICE_PATH = {
  'Digital Engineering': '/services/digital-engineering',
  'Artificial Intelligence': '/services/artificial-intelligence',
  Cloud: '/services/cloud',
  Engineering: '/services/engineering',
};

export default function Home() {
  const half = Math.ceil(H.clients.length / 2);
  const toLogo = c => ({ node: <LogoTile c={c} />, title: c.name, ariaLabel: c.name });
  return (
    <>
      <Hero
        bg="lines"
        mark={false}
        center
        title="Your Onshore Partner for"
        accent={<WordRotator words={['Digital Engineering', 'AI', 'Cloud', 'Data', 'DevOps']} label="digital engineering, AI, cloud, data, and DevOps" />}
        intro="Our onshore engineers design, build, and run your digital products, from cloud and data to AI, so your teams ship sooner."
        actions={<Btn to="/contact">Let&apos;s Talk</Btn>}
      />

      {/* What we do */}
      <section className="sec light sec--grid">
        <FrameRule className="frame-rule--top" />
        <FrameRule className="frame-rule--bottom" />
        <div className="wrap">
          <SectionHead variant="center" eyebrow="What We Do" title="Our Capabilities" intro="End-to-end technology services that transform your business and keep it growing." />
          <FrameRule className="frame-rule--mid" />
          <Capabilities items={H.capabilities} />
        </div>
      </section>

      {/* Business impact */}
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

      {/* Delivery approach */}
      <section className="sec light sec--flow">
        <div className="flow-bg" aria-hidden="true">
          <span className="flow-dots" />
          <span className="flow-orb flow-orb--a" />
          <span className="flow-orb flow-orb--b" />
          <span className="flow-orb flow-orb--c" />
        </div>
        <div className="wrap">
          <SectionHead
            variant="center"
            eyebrow="Modern Engineering Approach"
            title="Our Delivery Approach"
            intro="We combine strong engineering practices with modern development tools and intelligent workflows to deliver scalable, high-quality digital solutions efficiently. Our approach focuses on flexibility, speed, and building technology that evolves with your business."
          />
          <TimelineSection list={H.approach} vertical />
        </div>
      </section>

      {/* Clients */}
      <section className="sec light-2">
        <div className="wrap">
          <SectionHead variant="center" eyebrow="Our Clients" title="Trusted by Innovative Organizations" intro="We partner with forward-thinking companies across industries to deliver transformative digital solutions." />
        </div>
        <div className="logo-rows">
          <LogoLoop logos={H.clients.slice(0, half).map(toLogo)} speed={60} direction="left" logoHeight={64} gap={72} pauseOnHover fadeOut fadeOutWidth={0.08} ariaLabel="Client logos" />
          <LogoLoop logos={H.clients.slice(half).map(toLogo)} speed={60} direction="right" logoHeight={64} gap={72} pauseOnHover fadeOut fadeOutWidth={0.08} ariaLabel="More client logos" />
        </div>
      </section>

      {/* Case studies; the header hides once this section has scrolled past (see Header) */}
      <section className="sec light" data-nav-cutoff>
        <div className="wrap">
          <CaseCarousel list={H.caseStudies} />
        </div>
      </section>

      <SunriseScene
        lead="Let's Build the"
        keyLine="Future Together"
        text="Partner with Apptomate to accelerate innovation and create powerful digital platforms for the digital economy."
        cta="Contact Us"
      />
    </>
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
/** Branch diagram for the closing call to action: lines from both sides flow into the brand mark. */
function CtaDiagram() {
  const side = (
    <>
      <path d="M24 72 H84 C112 72 112 112 140 112 H184 C208 112 208 150 232 150 H252" />
      <path d="M24 150 H252" />
      <path d="M24 228 H84 C112 228 112 188 140 188 H184 C208 188 208 150 232 150 H252" />
      <circle className="xc-node" cx="140" cy="112" r="5" />
      <circle className="xc-node" cx="150" cy="150" r="5" />
      <circle className="xc-node" cx="140" cy="188" r="5" />
      <circle className="xc-end" cx="24" cy="72" r="4.5" />
      <circle className="xc-end" cx="24" cy="150" r="4.5" />
      <circle className="xc-end" cx="24" cy="228" r="4.5" />
      <circle className="xc-tip" cx="252" cy="150" r="4" />
    </>
  );
  return (
    <svg className="xc-diagram" viewBox="0 0 640 300" fill="none" aria-hidden="true">
      <circle className="xc-ring" cx="320" cy="150" r="112" />
      <circle className="xc-ring" cx="320" cy="150" r="150" />
      <g className="xc-lines">
        {side}
        <g transform="translate(640 0) scale(-1 1)">{side}</g>
        <path d="M262 0 C262 46 320 40 320 88 M378 0 C378 46 320 40 320 88" />
        <path d="M262 300 C262 254 320 260 320 212 M378 300 C378 254 320 260 320 212" />
      </g>
      <circle className="xc-halo" cx="320" cy="150" r="70" />
      <circle className="xc-core" cx="320" cy="150" r="60" />
      <g transform="translate(278.4 108.4) scale(2.6)">
        <path className="xc-mark" d="M16 5.5A10.5 10.5 0 1 0 26.5 16" strokeWidth="3.4" strokeLinecap="round" />
        <circle className="xc-dot" cx="24.6" cy="7.4" r="2.9" />
      </g>
    </svg>
  );
}

/** Closing call to action above the footer (after xbow.com): soft top wash, centred headline, short line,
 *  one button, and a branch diagram into the brand mark, framed by dashed guides.
 *  The About page keeps its own card (className "cta-team"). */
export function CtaBlock({ title, text, cta = 'Contact Us', to = '/contact', secondary, className = '', lead }) {
  if (!className.includes('cta-team')) {
    return (
      <section className={`sec light xc ${className}`.trim()}>
        <div className="xc-wash" aria-hidden="true" />
        <div className="wrap xc-in" data-reveal>
          <Heading text={title} className="xc-title" />
          {text && <p className="xc-text">{text}</p>}
          <div className="btn-row xc-actions">
            <Btn to={to}>{cta}</Btn>
            {secondary}
          </div>
          <CtaDiagram />
        </div>
      </section>
    );
  }
  return (
    <section className={`sec light cta-sec ${className}`.trim()}>
      <div className="wrap">
        <div className="cta-panel" data-reveal>
          <svg className="cta-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <path d="M16 5.5A10.5 10.5 0 1 0 26.5 16" strokeWidth="3.6" strokeLinecap="round" />
            <circle cx="24.6" cy="7.4" r="2.9" />
          </svg>
          {lead}
          <Heading text={title} className="cta-title" />
          {text && <p className="cta-text">{text}</p>}
          <div className="btn-row">
            <Btn to={to}>{cta}</Btn>
            {secondary}
          </div>
        </div>
      </div>
    </section>
  );
}
