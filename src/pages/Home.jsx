import { useEffect, useState } from 'react';
import { C, clientLogo, img } from '../lib/content.js';
import { FX } from '../components/fx.jsx';
import { Btn, CardCta, Heading, IconTile, Photo, SectionHead } from '../components/ui.jsx';
import { pad2 } from '../lib/format.js';
import ScrollStack, { ScrollStackItem } from '../rb/ScrollStack/ScrollStack.jsx';
import LogoLoop from '../rb/LogoLoop/LogoLoop.jsx';
import ScrollVelocity from '../rb/ScrollVelocity/ScrollVelocity.jsx';
import Noise from '../rb/Noise/Noise.jsx';
import CapabilityRail from '../components/CapabilityRail.jsx';
import SunriseScene from '../components/SunriseScene.jsx';

const H = C.home;
const CONSULTANT =
  'https://images.unsplash.com/photo-1758599543154-76ec1c4257df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjB0ZWNobm9sb2d5JTIwY29uc3VsdGFudCUyMHBvcnRyYWl0fGVufDF8fHx8MTc3Mzg1MjgyNnww&ixlib=rb-4.1.0&q=80&w=1080';
const SERVICE_PATH = {
  'Digital Engineering': '/services/digital-engineering',
  'Artificial Intelligence': '/services/artificial-intelligence',
  Cloud: '/services/cloud',
  Engineering: '/services/engineering',
};
const STACK_THEME = ['t-ink', 't-ember', 't-paper', 't-cream'];

function Ticker() {
  const [on, setOn] = useState(() => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? -1 : 0));
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = window.setInterval(() => setOn(i => {
      if (i >= H.ticker.length - 1) { window.clearInterval(id); return -1; }
      return i + 1;
    }), 900);
    return () => window.clearInterval(id);
  }, []);
  return (
    <p className="ticker" aria-label={H.ticker.join(' · ')}>
      {H.ticker.map((t, i) => (
        <span key={t} style={{ display: 'contents' }}>
          {i > 0 && <i aria-hidden="true">·</i>}
          <b className={i === on ? 'is-on' : ''}>{t}</b>
        </span>
      ))}
    </p>
  );
}

export default function Home() {
  const half = Math.ceil(H.clients.length / 2);
  const toLogo = c => ({ node: <LogoTile c={c} />, title: c.name, ariaLabel: c.name });
  return (
    <>
      <section className="hero" aria-label="Award-Winning Digital Services for Modern Enterprises">
        <div className="hero-fx">{FX.home()}</div>
        <div className="hero-scrim" />
        <div className="wrap">
          <div className="hero-body">
            <Ticker />
            <div className="hero-title" style={{ gridColumn: '1 / span 12' }}>
              <Heading text="Award-Winning Digital Services for Modern Enterprises" tag="h1" className="h-display" trigger="load" delay={60} />
            </div>
            <div className="hero-side" data-enter>
              <p className="lead">
                Digital Engineering, AI, Cloud &amp; Modern Engineering services delivered by our expert onshore team to accelerate your digital transformation.
              </p>
              <div className="btn-row">
                <Btn to="/contact">Let&apos;s Talk</Btn>
              </div>
            </div>
          </div>
          <div className="hero-foot">
            <span className="mono">Apptomate</span>
            <span className="scroll-cue mono"><i /></span>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="sec light cap-sec">
        <div className="wrap">
          <SectionHead eyebrow="What We Do" title="Our Capabilities" intro="Comprehensive technology solutions designed to transform your business and drive sustainable growth." />
          <CapabilityRail items={H.capabilities} />
        </div>
      </section>

      {/* Business impact */}
      <section className="sec dark">
        <div className="noise-layer"><Noise opacity={0.06} size={1.4} fps={12} /></div>
        <div className="wrap rel">
          <SectionHead
            eyebrow="Business Impact"
            title="Driving Real Business Outcomes"
            intro="We empower organizations to modernize their technology foundations, unlock data intelligence, and build scalable digital platforms that drive measurable business outcomes."
          />
          <div className="impact">
            <Photo className="impact-photo" src={img(CONSULTANT, 1200)} alt="" />
            <ul className="impact-list">
              {H.outcomes.map((o, i) => (
                <li key={o.text} className="impact-row">
                  <IconTile name={o.icon} />
                  <span>{o.text}</span>
                  <span className="mono">{pad2(i + 1)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="velocity-band" aria-hidden="true">
        <ScrollVelocity texts={[H.outcomes.map(o => o.text).join(' — ') + ' — ']} velocity={40} numCopies={4} />
      </div>

      {/* Delivery approach — the scroll moment */}
      <section className="sec light">
        <div className="wrap">
          <SectionHead
            eyebrow="Modern Engineering Approach"
            title="Our Delivery Approach"
            intro="We combine strong engineering practices with modern development tools and intelligent workflows to deliver scalable, high-quality digital solutions efficiently. Our approach focuses on flexibility, speed, and building technology that evolves with your business."
          />
          <ScrollStack useWindowScroll smoothScroll={false} itemDistance={72} itemStackDistance={24} stackPosition="14%" baseScale={0.9} itemScale={0.03} dimAmount={0.18}>
            {H.approach.map((s, i) => (
              <ScrollStackItem key={s.title} itemClassName={`stack-card ${STACK_THEME[i]}`}>
                <IconTile name={s.icon} />
                <span className="stack-num" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3 className="h2">{s.title}</h3>
                  <p className="body">{s.description}</p>
                </div>
              </ScrollStackItem>
            ))}
          </ScrollStack>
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
      <section className="sec dark">
        <div className="wrap">
          <SectionHead eyebrow="Case Studies" title="Real-World Impact" intro="Explore how we've helped organizations transform and achieve measurable results." />
          <CasePanels list={H.caseStudies} />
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

const industryOf = link => C.caseStudies.find(c => link.endsWith('/' + c.slug))?.industry;

/** Case studies as expanding photo panels: the active one widens and reveals its summary. */
function CasePanels({ list }) {
  const [on, setOn] = useState(0);
  return (
    <div className="cpanels" style={{ '--n': list.length }}>
      {list.map((s, i) => (
        <a
          key={s.title}
          href={'#' + s.link}
          className={`cpanel ${i === on ? 'is-on' : ''}`}
          onPointerEnter={() => setOn(i)}
          onFocus={() => setOn(i)}
        >
          <img src={img(s.image, 1200)} alt="" loading="lazy" />
          <span className="cpanel-shade" aria-hidden="true" />
          <span className="cpanel-num mono">{industryOf(s.link) || `${pad2(i + 1)} / ${pad2(list.length)}`}</span>
          <span className="cpanel-body">
            <h3 className="cpanel-title">{s.title}</h3>
            <span className="cpanel-more">
              <span className="cpanel-more-in">
                <span className="cpanel-sum">{s.summary}</span>
                <CardCta>Read Case Study</CardCta>
              </span>
            </span>
          </span>
        </a>
      ))}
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

/** Closing call to action with the interactive React Bits DotGrid behind it. */
export function CtaBlock({ title, text, cta = 'Contact Us', to = '/contact', secondary }) {
  return (
    <section className="cta-block dark">
      <div className="cta-fx">{FX.cta()}</div>
      <div className="wrap cta-inner">
        <Heading text={title} className="h-display" />
        {text && <p className="lead">{text}</p>}
        <div className="btn-row" style={{ justifyContent: 'center' }}>
          <Btn to={to}>{cta}</Btn>
          {secondary}
        </div>
      </div>
    </section>
  );
}
