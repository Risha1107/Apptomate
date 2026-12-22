import { useEffect, useRef, useState } from 'react';
import { C, img } from '../lib/content.js';
import { Hero } from '../components/Hero.jsx';
import { Btn, Eyebrow, Heading, Icon, Photo, SectionHead } from '../components/ui.jsx';
import { CtaBlock } from './Home.jsx';

// Placeholder portraits (Unsplash) until the client sends real headshots.
const FACES = ['photo-1507003211169-0a1dd7228f2d', 'photo-1500648767791-00dcc994a43e', 'photo-1519085360753-af0119f7cbe7'];
const face = (i, w, h) => `https://images.unsplash.com/${FACES[i % FACES.length]}?auto=format&fit=crop&crop=faces&w=${w}&h=${h}&q=80`;

const TEAM_PHOTO =
  'https://images.unsplash.com/photo-1770777843445-2a1621b1201d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB0ZWFtd29yayUyMGNvbGxhYm9yYXRpb258ZW58MXx8fHwxNzczMTIyOTU4fDA&ixlib=rb-4.1.0&q=80&w=1080';

// Stat values: a number gets its suffix set smaller ("6 Continents" → 6 + Continents); words stay as they are.
function StatValue({ value }) {
  const m = String(value).match(/^(\d+)(\+?)\s*(.*)$/);
  if (!m) return value;
  return (
    <>
      {m[1]}{m[2]}
      {m[3] && <small>{m[3]}</small>}
    </>
  );
}


/** Values as expanding panels: one panel is open (red, with its description); the rest show a number
 *  and a vertical title. Hover, focus or tap opens a panel. They cycle on their own until someone
 *  interacts, and stay still with reduced motion. */
function ValuePanels({ list }) {
  const [open, setOpen] = useState(0);
  const touched = useRef(false);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = window.setInterval(() => {
      if (!touched.current) setOpen(o => (o + 1) % list.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [list.length]);
  const pick = i => { touched.current = true; setOpen(i); };
  return (
    <ul className="vp" data-reveal>
      {list.map((v, i) => (
        <li key={v.title} className={`vp-panel ${open === i ? 'is-open' : ''}`} style={{ '--i': i }}>
          <button type="button" className="vp-hit" aria-expanded={open === i} onPointerEnter={() => pick(i)} onFocus={() => pick(i)} onClick={() => pick(i)}>
            <span className="vp-num">{String(i + 1).padStart(2, '0')}</span>
            <span className="vp-ico"><Icon name={v.icon} /></span>
            <span className="vp-title">{v.title}</span>
            <span className="vp-body"><span className="vp-desc">{v.description}</span></span>
            <span className="vp-big" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <span className="vp-bar" aria-hidden="true" />
          </button>
        </li>
      ))}
    </ul>
  );
}

export default function About() {
  const A = C.about;
  return (
    <>
      <Hero
        eyebrow="About Us"
        title="Pioneering Digital Transformation"
        intro="A Global IT & Software Consulting Company with roots dating back to 2009, focused on bringing conventional and digital solutions for diversified businesses across the planet."
      />

      <section className="sec light">
        <div className="wrap story">
          <div className="story-text">
            <Eyebrow>Our Story</Eyebrow>
            <Heading text="Building Tomorrow's Technology Today" />
            <p className="lead">
              Apptomate is a Global IT / Software Consulting and Management Company with roots dated back to 2009 focused on bringing conventional and digital solutions for diversified businesses across the planet. We have proven tracks transforming Engineering, Technology and process of defining both with consistent innovation and renovation.
            </p>
            <p className="body">
              Comprehensive portfolio of our services with global presence stretched over 6 continents serving clients making us globally recognized to withstand our values in promise and modern solutions.
            </p>
            <p className="body">
              Our idea preneurs have strong and deep rooted command over technology, making us alienated for our products and services quality over competitors. We joined hands from 140+ countries serving the following areas — ERP, IT infrastructure, Engineering, R&amp;D and Business services bring expertise under a single roof to help the clients in breaking the stereotypes with heirloom to fill the space which is unaddressed.
            </p>
          </div>
          <div className="story-photo">
            <Photo src={img(TEAM_PHOTO, 1200)} alt="Apptomate Team" />
          </div>
        </div>
      </section>

      <section className="sec light-3 sec--stats">
        <div className="wrap">
          <ul className="statband">
            {A.stats.map(s => (
              <li key={s.label} className="statband-item">
                <span className="statband-top">
                  <Icon name={s.icon} className="ph statband-icon" />
                  <span className="stat-label mono">{s.label}</span>
                </span>
                <span className={`stat-value ${/^\d/.test(String(s.value)) ? '' : 'stat-value--word'}`}><StatValue value={s.value} /></span>
                <span className="small">{s.description}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec light sec--after-stats">
        <div className="wrap">
          <div className="manifesto">
            <div className="manifesto-head">
              <Heading text="Redefining Organizational Experience" />
            </div>
            <blockquote className="manifesto-quote">
              <span className="manifesto-mark" aria-hidden="true">“</span>
              <p className="manifesto-text">
                We redefine organizational user experience and make our clients reimagine their future with uplifting of their business values from unexpected to expected.
              </p>
            </blockquote>
          </div>
          <div className="mv mt-l">
            <div className="mv-item">
              <span className="mv-num">01</span>
              <h3 className="h2">Our Mission</h3>
              <p>To empower organizations with cutting-edge technology solutions that drive innovation, efficiency, and sustainable growth. We believe in making advanced technology accessible and impactful for businesses of all sizes.</p>
            </div>
            <div className="mv-item">
              <span className="mv-num">02</span>
              <h3 className="h2">Our Vision</h3>
              <p>To be the most trusted and innovative technology consulting partner globally, recognized for transforming businesses through intelligent engineering, AI-driven solutions, and cloud excellence.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec light">
        <div className="wrap">
          <SectionHead variant="center" eyebrow="Our Values" title="What Drives Us" intro="Four principles behind every engagement, from the first call to the final release." />
          <ValuePanels list={A.values} />
        </div>
      </section>

      <section className="sec light-3">
        <div className="wrap">
          <SectionHead eyebrow="Leadership" title="Our Team" />
          <ul className="team">
            {A.team.map((m, i) => (
              <li key={m.name}>
                <figure className="person" data-reveal style={{ '--d': `${i * 80}ms` }}>
                  <div className="photo person-photo"><img src={face(i, 680, 820)} alt={m.name} loading="lazy" decoding="async" /></div>
                  <figcaption>
                    <span className="person-name">{m.name}</span>
                    <span className="person-role">{m.role}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBlock
        title="Join Our Growing Team"
        text="We're always looking for passionate engineers, designers, and innovators to help us build the future of digital technology."
        cta="View Careers"
        to="/careers"
        secondary={<Btn to="/contact" variant="ghost">Contact Us</Btn>}
      />
    </>
  );
}
