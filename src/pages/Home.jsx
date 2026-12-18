import { useState } from 'react';
import { C, clientLogo, img } from '../lib/content.js';
import { AutoToggle, Btn, CardCta, Icon, Photo, SectionHead } from '../components/ui.jsx';
import { pad2 } from '../lib/format.js';

const H = C.home;
const CONSULTANT =
  'https://images.unsplash.com/photo-1758599543154-76ec1c4257df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjB0ZWNobm9sb2d5JTIwY29uc3VsdGFudCUyMHBvcnRyYWl0fGVufDF8fHx8MTc3Mzg1MjgyNnww&ixlib=rb-4.1.0&q=80&w=1080';
const SERVICE_PATH = {
  'Digital Engineering': '/services/digital-engineering',
  'Artificial Intelligence': '/services/artificial-intelligence',
  Cloud: '/services/cloud',
  Engineering: '/services/engineering',
};
const industryOf = link => C.caseStudies.find(c => link.endsWith('/' + c.slug))?.industry;

export default function Home() {
  return (
    <>
      <section className="hero hero--home" aria-label="Award-Winning Digital Services for Modern Enterprises">
        <div className="wrap">
          <div className="hero-body">
            <p className="hero-services" aria-label={H.ticker.join(', ')}>
              {H.ticker.map((t, i) => (
                <span key={t}>
                  {t.toLowerCase().replace(/(^|\s)\S/g, s => s.toUpperCase()).replace('Ai', 'AI').replace('Devops', 'DevOps')}
                  {i < H.ticker.length - 1 && <i aria-hidden="true">·</i>}
                </span>
              ))}
            </p>
            <h1 className="h-display hero-title">Award-Winning Digital Services for Modern Enterprises</h1>
            <div className="hero-side">
              <p className="lead">
                Digital Engineering, AI, Cloud &amp; Modern Engineering services delivered by our expert onshore team to accelerate your digital transformation.
              </p>
              <div className="btn-row">
                <Btn to="/contact">Let&apos;s Talk</Btn>
              </div>
            </div>
          </div>
        </div>
        <div className="wrap">
          <LogoMarquee clients={H.clients} />
        </div>
      </section>

      {/* What we do */}
      <section className="sec">
        <div className="wrap">
          <SectionHead eyebrow="What We Do" title="Our Capabilities" intro="Comprehensive technology solutions designed to transform your business and drive sustainable growth." />
          <div className="grid grid--4">
            {H.capabilities.map(c => (
              <a key={c.title} href={'#' + SERVICE_PATH[c.title]} className="card cap-card">
                <Icon name={c.icon} />
                <h3 className="h3">{c.title}</h3>
                <p className="small">{c.description}</p>
                <ul className="tick-list">
                  {c.items.map(it => <li key={it}>{it}</li>)}
                </ul>
                <CardCta>Learn More</CardCta>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Business impact */}
      <section className="sec sec--tint">
        <div className="wrap">
          <SectionHead
            eyebrow="Business Impact"
            title="Driving Real Business Outcomes"
            intro="We empower organizations to modernize their technology foundations, unlock data intelligence, and build scalable digital platforms that drive measurable business outcomes."
          />
          <div className="split">
            <Photo className="split-photo" src={img(CONSULTANT, 1200)} alt="" />
            <ul className="rows">
              {H.outcomes.map(o => (
                <li key={o.text} className="row">
                  <Icon name={o.icon} />
                  <span>{o.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Delivery approach */}
      <section className="sec">
        <div className="wrap">
          <SectionHead
            eyebrow="Modern Engineering Approach"
            title="Our Delivery Approach"
            intro="We combine strong engineering practices with modern development tools and intelligent workflows to deliver scalable, high-quality digital solutions efficiently. Our approach focuses on flexibility, speed, and building technology that evolves with your business."
          />
          <ApproachSteps steps={H.approach} />
        </div>
      </section>

      {/* Clients */}
      <section className="sec sec--tint">
        <div className="wrap">
          <SectionHead eyebrow="Our Clients" title="Trusted by Innovative Organizations" intro="We partner with forward-thinking companies across industries to deliver transformative digital solutions." />
          <ul className="logo-grid" aria-label="Client logos">
            {H.clients.map(c => <LogoTile key={c.name} c={c} />)}
          </ul>
        </div>
      </section>

      {/* Case studies */}
      <section className="sec">
        <div className="wrap">
          <SectionHead eyebrow="Case Studies" title="Real-World Impact" intro="Explore how we've helped organizations transform and achieve measurable results." />
          <div className="grid grid--3">
            {H.caseStudies.map(s => (
              <a key={s.title} href={'#' + s.link} className="card card--media">
                <div className="card-media"><img src={img(s.image, 900)} alt="" loading="lazy" /></div>
                <div className="card-body">
                  {industryOf(s.link) && <p className="meta">{industryOf(s.link)}</p>}
                  <h3 className="h3">{s.title}</h3>
                  <p className="small">{s.summary}</p>
                  <CardCta>Read Case Study</CardCta>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <CtaBlock
        title="Let's Build the Future Together"
        text="Partner with Apptomate to accelerate innovation and create powerful digital platforms for the digital economy."
        cta="Contact Us"
      />
    </>
  );
}

/**
 * Delivery approach: all four steps stay readable. A rail fills to the step in focus,
 * steps up to it are marked done, and the rest soften. Hover, click or Tab moves it.
 */
function ApproachSteps({ steps }) {
  const [on, setOn] = useState(0);
  return (
    <ol className="approach" style={{ '--n': steps.length }}>
      {steps.map((s, i) => (
        <li
          key={s.title}
          className={`approach-step ${i === on ? 'is-on' : ''} ${i < on ? 'is-done' : ''}`}
          tabIndex={0}
          aria-current={i === on ? 'step' : undefined}
          onMouseEnter={() => setOn(i)}
          onFocus={() => setOn(i)}
          onClick={() => setOn(i)}
        >
          <span className="approach-dot">{pad2(i + 1)}</span>
          <span className="approach-icon"><Icon name={s.icon} /></span>
          <h3 className="h3">{s.title}</h3>
          <p className="small">{s.description}</p>
        </li>
      ))}
    </ol>
  );
}

/** Client logos drifting right to left. Pauses on hover or with the button; still under reduced motion. */
function LogoMarquee({ clients }) {
  const [on, setOn] = useState(true);
  return (
    <div className={`marquee ${on ? '' : 'is-paused'}`}>
      <div className="marquee-view">
        <ul className="marquee-track" aria-label="Client logos">
          {clients.map(c => <LogoTile key={c.name} c={c} eager />)}
          {clients.map(c => <LogoTile key={c.name + '-2'} c={c} hidden eager />)}
        </ul>
      </div>
      <AutoToggle on={on} onChange={setOn} what="client logos" className="marquee-toggle" />
    </div>
  );
}

function LogoTile({ c, hidden, eager }) {
  const src = clientLogo(c.name);
  return (
    <li className={`logo-tile ${c.dark ? 'is-dark' : ''}`} aria-hidden={hidden || undefined}>
      {src ? <img src={src} alt={hidden ? '' : c.name} loading={eager ? 'eager' : 'lazy'} /> : <span>{c.name}</span>}
    </li>
  );
}

/** Closing call to action: the one dark band on each page. */
export function CtaBlock({ title, text, cta = 'Contact Us', to = '/contact', secondary }) {
  return (
    <section className="cta-block">
      <div className="wrap cta-inner">
        <h2 className="h1">{title}</h2>
        {text && <p className="lead">{text}</p>}
        <div className="btn-row">
          <Btn to={to} variant="invert">{cta}</Btn>
          {secondary}
        </div>
      </div>
    </section>
  );
}
