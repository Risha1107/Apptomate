import { useEffect, useRef, useState } from 'react';
import { C, img } from '../lib/content.js';
import { Hero } from '../components/Hero.jsx';
import { Btn, Heading, Icon, Photo, SectionHead } from '../components/ui.jsx';
import { CtaBlock } from './Home.jsx';

// Placeholder portraits (Unsplash) until the client sends real headshots.
const FACES = ['photo-1507003211169-0a1dd7228f2d', 'photo-1500648767791-00dcc994a43e', 'photo-1519085360753-af0119f7cbe7'];
const face = (i, w, h) => `https://images.unsplash.com/${FACES[i % FACES.length]}?auto=format&fit=crop&crop=faces&w=${w}&h=${h}&q=80`;

const TEAM_PHOTO =
  'https://images.unsplash.com/photo-1770777843445-2a1621b1201d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB0ZWFtd29yayUyMGNvbGxhYm9yYXRpb258ZW58MXx8fHwxNzczMTIyOTU4fDA&ixlib=rb-4.1.0&q=80&w=1080';

// Stat values: a number gets its suffix set smaller ("6 Continents" -> 6 + Continents) and counts up when it
// scrolls into view (a year counts the last 20 years up to it); words just rise in.
function StatValue({ value }) {
  const m = String(value).match(/^(\d+)(\+?)\s*(.*)$/);
  const ref = useRef(null);
  const target = m ? Number(m[1]) : 0;
  const from = target >= 1900 ? target - 20 : 0;
  const [n, setN] = useState(m ? target : 0);
  const isNum = Boolean(m);
  useEffect(() => {
    const el = ref.current;
    if (!isNum || !el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    setN(from);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const dur = 1600;
      const tick = now => {
        const p = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 4);
        setN(Math.round(from + (target - from) * eased));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [isNum, from, target]);
  if (!m) return <span className="stat-word">{value}</span>;
  return (
    <span ref={ref} className="stat-count" aria-label={String(value)}>
      <span aria-hidden="true" style={{ minWidth: `${m[1].length}ch` }}>{n}{m[2]}</span>
      {m[3] && <small aria-hidden="true">{m[3]}</small>}
    </span>
  );
}

/** A sentence whose words light up from faint to ink one by one as it scrolls through the viewport. */
function ScrollWords({ text, accent = [] }) {
  const ref = useRef(null);
  const words = text.split(' ');
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const spans = [...el.querySelectorAll('.sw-word')];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { spans.forEach(s => s.style.setProperty('--lit', 1)); return undefined; }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.85 - vh * 0.3 + r.height * 0.4)));
      const pos = p * spans.length;
      spans.forEach((s, i) => s.style.setProperty('--lit', Math.min(1, Math.max(0, pos - i)).toFixed(3)));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [text]);
  return (
    <span ref={ref} className="sw">
      {words.map((w, i) => (
        <span key={i} className={`sw-word ${accent.includes(i) ? 'is-accent' : ''}`}>{w}{i < words.length - 1 ? ' ' : ''}</span>
      ))}
    </span>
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
        bg="photo"
        bgPhoto={img(TEAM_PHOTO, 2000)}
        mark={false}
        eyebrow="About Us"
        title="Pioneering Digital Transformation"
        intro="A Global IT & Software Consulting Company with roots dating back to 2009, focused on bringing conventional and digital solutions for diversified businesses across the planet."
      />

      <section className="sec light ast">
        <div className="wrap">
          <h2 className="ast-title" data-reveal>Building Tomorrow's <span>Technology Today</span></h2>
          <div className="ast-grid">
            <p className="ast-lead" data-reveal>
              Apptomate is a global IT and software consulting and management company, founded in 2009. We bring conventional and
              digital solutions to diversified businesses around the world, with a proven record of transforming engineering,
              technology and process through constant innovation.
            </p>
            <div className="ast-cols">
              <div className="ast-col" data-reveal style={{ '--d': '80ms' }}>
                <span className="ast-ico"><Icon name={{ icon: 'globe' }} /></span>
                <h3>Recognized worldwide</h3>
                <p>Our services reach clients on six continents, and we're known for standing by our values and delivering modern solutions.</p>
              </div>
              <div className="ast-col" data-reveal style={{ '--d': '160ms' }}>
                <span className="ast-ico"><Icon name={{ icon: 'lightbulb' }} /></span>
                <h3>Quality that sets us apart</h3>
                <p>Our idea-preneurs bring a deep command of technology, and that sets the quality of our products and services apart.</p>
              </div>
              <div className="ast-col" data-reveal style={{ '--d': '240ms' }}>
                <span className="ast-ico"><Icon name={{ icon: 'layers' }} /></span>
                <h3>Everything under one roof</h3>
                <p>With people from 140+ countries, we help clients break with convention and fill the gaps others leave unaddressed.</p>
              </div>
            </div>
          </div>
          <ul className="ast-areas" data-reveal aria-label="Areas we serve">
            {['ERP', 'IT infrastructure', 'Engineering', 'R&D', 'Business services'].map(a => <li key={a}>{a}</li>)}
          </ul>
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
                <ScrollWords text="We redefine organizational user experience and make our clients reimagine their future with uplifting of their business values from unexpected to expected." accent={[19, 20, 21]} />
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
        className="cta-team"
        lead={
          <ul className="cta-faces" aria-hidden="true">
            {A.team.slice(0, 3).map((m, i) => <li key={m.name}><img src={face(i, 120, 120)} alt="" loading="lazy" decoding="async" /></li>)}
          </ul>
        }
        title="Join Our Growing Team"
        text="We're always looking for passionate engineers, designers, and innovators to help us build the future of digital technology."
        cta="View Careers"
        to="/careers"
        secondary={<Btn to="/contact" variant="ghost">Contact Us</Btn>}
      />
    </>
  );
}
