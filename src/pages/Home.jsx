import SunriseScene from '../components/SunriseScene.jsx';
import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { C, clientLogo, img } from '../lib/content.js';
import { Btn, CardCta, Heading, Icon, SectionHead } from '../components/ui.jsx';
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
        title="Ship Enterprise Software"
        accent="Faster"
        intro="Our onshore engineers design, build, and run your digital products, from cloud and data to AI, so your teams ship sooner."
        actions={<Btn to="/contact">Let&apos;s Talk</Btn>}
      />

      {/* What we do */}
      <section className="sec light">
        <div className="wrap">
          <SectionHead variant="center" eyebrow="What We Do" title="Our Capabilities" intro="End-to-end technology services that transform your business and keep it growing." />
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
      <section className="sec light">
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

/** Capabilities as a bento of four cards: icon, plain summary, the services inside, and a link. */
function Capabilities({ items }) {
  return (
    <ul className="capb">
      {items.map((c, i) => (
        <li key={c.title} className="capb-card" data-reveal style={{ '--d': `${i * 80}ms` }}>
          <a href={'#' + (SERVICE_PATH[c.title] || '/services')}>
            <span className="capb-top">
              <span className="capb-ico"><Icon name={c.icon} /></span>
              <span className="capb-num">{pad2(i + 1)}</span>
            </span>
            <h3 className="capb-title">{c.title}</h3>
            <p className="capb-text">{CAP_COPY[c.title] || c.description}</p>
            <span className="capb-tags">
              {c.items.map(s => <span key={s}>{s}</span>)}
            </span>
            <CardCta>Explore {c.title}</CardCta>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Business outcomes as a grid of tiles that rise in one after another. */
function Outcomes({ list }) {
  return (
    <ol className="ocg">
      {list.map((o, i) => (
        <li key={o.text} className="ocg-tile" data-reveal style={{ '--d': `${(i % 3) * 90}ms` }}>
          <span className="ocg-ico"><Icon name={o.icon} /></span>
          <span className="ocg-num">{pad2(i + 1)}</span>
          <h3 className="ocg-title">{sentence(o.text)}</h3>
          {OUTCOME_COPY[o.text] && <p className="ocg-text">{OUTCOME_COPY[o.text]}</p>}
        </li>
      ))}
    </ol>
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
        <SectionHead variant="center" eyebrow="Case Studies" title="Real-World Impact" intro="Explore how we've helped organizations transform and achieve measurable results." />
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
