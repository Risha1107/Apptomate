import SunriseScene from '../components/SunriseScene.jsx';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { C, clientLogo, img } from '../lib/content.js';
import { Btn, CardCta, Heading, Icon, Photo, SectionHead } from '../components/ui.jsx';
import { Hero } from '../components/Hero.jsx';
import { TimelineSection } from '../components/SectionLayouts.jsx';
import { pad2 } from '../lib/format.js';
import LogoLoop from '../rb/LogoLoop/LogoLoop.jsx';

const H = C.home;
const CONSULTANT =
  'https://images.unsplash.com/photo-1758599543154-76ec1c4257df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjB0ZWNobm9sb2d5JTIwY29uc3VsdGFudCUyMHBvcnRyYWl0fGVufDF8fHx8MTc3Mzg1MjgyNnww&ixlib=rb-4.1.0&q=80&w=1080';
const SERVICE_PATH = {
  'Digital Engineering': '/services/digital-engineering',
  'Artificial Intelligence': '/services/artificial-intelligence',
  Cloud: '/services/cloud',
  Engineering: '/services/engineering',
};
const PILL = { 'DIGITAL ENGINEERING': 'Digital Engineering', AI: 'AI', CLOUD: 'Cloud', DATA: 'Data', DEVOPS: 'DevOps' };

export default function Home() {
  const half = Math.ceil(H.clients.length / 2);
  const toLogo = c => ({ node: <LogoTile c={c} />, title: c.name, ariaLabel: c.name });
  return (
    <>
      <Hero
        title="Award-Winning Digital Services for"
        accent="Modern Enterprises"
        intro="Digital Engineering, AI, Cloud & Modern Engineering services delivered by our expert onshore team to accelerate your digital transformation."
        actions={<Btn to="/contact">Let&apos;s Talk</Btn>}
        before={
          <ul className="vh-pills" aria-label="What we do">
            {H.ticker.map(t => <li key={t}>{PILL[t] || t}</li>)}
          </ul>
        }
      />

      {/* What we do */}
      <section className="sec light">
        <div className="wrap">
          <SectionHead eyebrow="What We Do" title="Our Capabilities" intro="Comprehensive technology solutions designed to transform your business and drive sustainable growth." />
          <CapabilityExplorer items={H.capabilities} />
        </div>
      </section>

      {/* Business impact */}
      <section className="sec light-3">
        <div className="wrap">
          <SectionHead
            eyebrow="Business Impact"
            title="Driving Real Business Outcomes"
            intro="We empower organizations to modernize their technology foundations, unlock data intelligence, and build scalable digital platforms that drive measurable business outcomes."
          />
          <Outcomes list={H.outcomes} />
        </div>
      </section>

      {/* Delivery approach */}
      <section className="sec light">
        <div className="wrap">
          <SectionHead
            eyebrow="Modern Engineering Approach"
            title="Our Delivery Approach"
            intro="We combine strong engineering practices with modern development tools and intelligent workflows to deliver scalable, high-quality digital solutions efficiently. Our approach focuses on flexibility, speed, and building technology that evolves with your business."
          />
          <TimelineSection list={H.approach} />
        </div>
      </section>

      {/* Clients */}
      <section className="sec light-2">
        <div className="wrap">
          <SectionHead variant="center" eyebrow="Our Clients" title="Trusted by Innovative Organizations" intro="We partner with forward-thinking companies across industries to deliver transformative digital solutions." />
        </div>
        <div className="logo-rows">
          <LogoLoop logos={H.clients.slice(0, half).map(toLogo)} speed={60} direction="left" logoHeight={108} gap={14} pauseOnHover fadeOut fadeOutWidth={0.08} ariaLabel="Client logos" />
          <LogoLoop logos={H.clients.slice(half).map(toLogo)} speed={60} direction="right" logoHeight={108} gap={14} pauseOnHover fadeOut fadeOutWidth={0.08} ariaLabel="More client logos" />
        </div>
      </section>

      {/* Case studies */}
      <section className="sec light">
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

/** Capabilities as a segmented switcher: pick a capability, its card shows what it covers. */
function CapabilityExplorer({ items }) {
  const [on, setOn] = useState(0);
  const c = items[on];
  return (
    <div className="capx" data-reveal>
      <div className="capx-tabs" role="tablist" aria-label="Capabilities">
        {items.map((x, i) => (
          <button key={x.title} type="button" role="tab" aria-selected={i === on} className={`capx-tab ${i === on ? 'is-on' : ''}`} onClick={() => setOn(i)}>
            <Icon name={x.icon} />
            <span>{x.title}</span>
          </button>
        ))}
      </div>
      <div className="capx-panel" role="tabpanel" key={on}>
        <div className="capx-main">
          <span className="capx-count">{pad2(on + 1)} / {pad2(items.length)}</span>
          <h3 className="capx-title">{c.title}</h3>
          <p className="capx-text">{c.description}</p>
          <Btn to={SERVICE_PATH[c.title] || '/services'} variant="ghost">Explore {c.title}</Btn>
        </div>
        <ul className="capx-list">
          {c.items.map((s, i) => (
            <li key={s} style={{ '--d': `${i * 45}ms` }}><span>{pad2(i + 1)}</span>{s}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Outcomes beside a sticky photo; the row in the middle of the screen is highlighted as you scroll. */
function Outcomes({ list }) {
  const root = useRef(null);
  const [on, setOn] = useState(0);
  useEffect(() => {
    const rows = [...root.current.querySelectorAll('.oc-row')];
    const io = new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting) setOn(rows.indexOf(e.target)); });
    }, { rootMargin: '-45% 0px -45% 0px' });
    rows.forEach(r => io.observe(r));
    return () => io.disconnect();
  }, []);
  return (
    <div className="oc" ref={root}>
      <div className="oc-media">
        <Photo src={img(CONSULTANT, 1200)} alt="" />
        <div className="oc-badge" aria-hidden="true">
          <span>{pad2(on + 1)}</span>
          <i style={{ width: `${((on + 1) / list.length) * 100}%` }} />
        </div>
      </div>
      <ol className="oc-list">
        {list.map((o, i) => (
          <li key={o.text} className={`oc-row ${i === on ? 'is-on' : ''}`}>
            <span className="oc-num">{pad2(i + 1)}</span>
            <span className="chip-ico"><Icon name={o.icon} /></span>
            <span className="oc-text">{o.text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

const industryOf = link => C.caseStudies.find(c => link.endsWith('/' + c.slug))?.industry;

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
        <SectionHead eyebrow="Case Studies" title="Real-World Impact" intro="Explore how we've helped organizations transform and achieve measurable results." />
        <div className="cc-nav">
          <button type="button" onClick={() => move(-1)} disabled={at.start} aria-label="Previous case studies"><ArrowLeft size={18} /></button>
          <button type="button" onClick={() => move(1)} disabled={at.end} aria-label="Next case studies"><ArrowRight size={18} /></button>
        </div>
      </div>
      <ul className="cc-track" ref={track} onScroll={sync}>
        {list.map((s, i) => (
          <li key={s.title} className="cc-card" data-reveal style={{ '--d': `${i * 60}ms` }}>
            <a href={'#' + s.link}>
              <div className="photo cc-photo"><img src={img(s.image, 900)} alt="" loading="lazy" decoding="async" /></div>
              <span className="cc-tag">{industryOf(s.link) || `${pad2(i + 1)} / ${pad2(list.length)}`}</span>
              <h3 className="cc-title">{s.title}</h3>
              <p className="cc-sum">{s.summary}</p>
              <CardCta>Read Case Study</CardCta>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function LogoTile({ c }) {
  const src = clientLogo(c.name);
  return (
    <span className={`logo-tile ${c.dark ? 'is-dark' : ''}`}>
      {src && <img src={src} alt={c.name} />}
    </span>
  );
}

/** Closing call to action: a dusty-rose panel with the brand mark drawn large behind the headline. */
export function CtaBlock({ title, text, cta = 'Contact Us', to = '/contact', secondary }) {
  return (
    <section className="sec light cta-sec">
      <div className="wrap">
        <div className="cta-panel" data-reveal>
          <svg className="cta-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <path d="M16 5.5A10.5 10.5 0 1 0 26.5 16" strokeWidth="3.6" strokeLinecap="round" />
            <circle cx="24.6" cy="7.4" r="2.9" />
          </svg>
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
