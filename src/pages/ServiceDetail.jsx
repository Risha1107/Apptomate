import { SiGooglecloud } from 'react-icons/si';
import { FaAws } from 'react-icons/fa6';
import { VscAzure } from 'react-icons/vsc';
import { C, img } from '../lib/content.js';
import { Hero } from '../components/Hero.jsx';
import { Btn, IconTile, Photo, SectionHead } from '../components/ui.jsx';
import { ProofSection } from '../components/Proof.jsx';
import { casesFor } from '../lib/cases.js';
import { BentoSection, SwapSection, TimelineSection } from '../components/SectionLayouts.jsx';
import { layoutFor } from '../lib/layout.js';
import { GlowGrid, LayerStepper, PixelSet, PlatformCards, TechStack } from '../components/RbSections.jsx';
import CapabilityProgram from '../sections/capability-program/App.jsx';
import '../sections/capability-program/style.css';
import { CtaBlock } from './Home.jsx';

const PROVIDER_ICON = { aws: FaAws, azure: VscAzure, gcp: SiGooglecloud };
const items = s => s.blocks.find(b => b.type === 'items')?.items || [];
const ctaOf = s => s.blocks.find(b => b.type === 'cta');
const labelsOf = s => s.blocks.find(b => b.type === 'labels')?.items;

/** Capabilities with photographs (AI, Cloud solutions, Engineering) as alternating feature rows. */
function Features({ list, cta }) {
  return (
    <div>
      {list.map(f => (
        <div key={f.title} className="feature">
          <div className="feature-text">
            <IconTile name={f.icon} />
            <h3 className="h2">{f.title}</h3>
            <p className="body">{f.description}</p>
            {f.tags && <div className="chips">{f.tags.map(t => <span key={t} className="chip">{t}</span>)}</div>}
          </div>
          <div className="feature-photo">
            <Photo src={img(f.image, 1200)} alt={f.title} />
          </div>
        </div>
      ))}
      {cta && <div className="mt-m"><Btn to={cta.to} variant="ghost">{cta.label}</Btn></div>}
    </div>
  );
}

function Providers({ list }) {
  return (
    <div className="providers">
      {list.map(p => {
        const I = PROVIDER_ICON[p.logo];
        return (
          <div key={p.name} className="provider">
            <span className="provider-logo" style={{ background: p.bg, color: p.color }}>{I && <I />}</span>
            <div>
              <p className="mono">{p.short}</p>
              <h3 className="h3 mt-s">{p.name}</h3>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function SectionBody({ s }) {
  const list = items(s);
  const cta = ctaOf(s);
  const first = list[0] || {};
  if (s.blocks.some(b => b.type === 'cloudLogos') || first.logo) return <Providers list={list} />;
  if (first.layer) return <LayerStepper list={list} theme={s.__theme} />;
  if (first.stage || first.step) return <TimelineSection list={list} />;
  if (labelsOf(s)) return <PlatformCards center={labelsOf(s)} list={list} />;
  if (first.image) return <Features list={list} cta={cta} />;
  return (
    <>
      {{
        swap: <SwapSection list={list} theme={s.__theme} />,
        console: <TechStack list={list} theme={s.__theme} label={s.title} />,
        bento: <BentoSection list={list} theme={s.__theme} />,
        pixel: <PixelSet list={list} theme={s.__theme} />,
        glow: <GlowGrid list={list} theme={s.__theme} />,
      }[layoutFor(s.title)]}
      {cta && <div className="mt-m"><Btn to={cta.to} variant="ghost">{cta.label}</Btn></div>}
    </>
  );
}

export default function ServiceDetail({ slug }) {
  const P = C.services[slug];
  const h = P.hero;
  return (
    <>
      <Hero
        bg="lines"
        mark={false}
        eyebrow={h.eyebrow}
        title={h.titleParts[0]}
        accent={h.titleParts.slice(1).join(' ')}
        tagline={h.tagline}
        intro={h.intro}
        actions={h.ctas.map(c => <Btn key={c.label} to={c.to}>{c.label}</Btn>)}
      />
      {P.sections.map((s, i) => {
        if (s.title === 'The AI Transformation Journey') return <JourneyProgram key={s.title} s={s} />;
        const tone = i % 2 === 0 ? 'dark' : 'light';
        s.__theme = tone === 'dark' ? 'dark' : 'light';
        return (
          <section key={s.eyebrow + s.title} className={`sec ${tone}`}>
            <div className="wrap">
              <SectionHead eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
              <SectionBody s={s} />
            </div>
          </section>
        );
      })}
      <ProofSection cases={casesFor({ service: slug })} tone={P.sections.length % 2 === 0 ? 'dark-2' : 'light'} />
      <CtaBlock title={P.close.title} text={P.close.text} cta={P.close.cta.label} to={P.close.cta.to} />
    </>
  );
}

// Photos for each step of the AI journey (strategy, data, intelligent systems, optimization).
const JOURNEY_IMG = [
  'https://images.unsplash.com/photo-1759661966728-4a02e3c6ed91?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1678845536613-5cf0ec5245cd?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1759395162739-84190996783c?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80',
];

/** The AI Transformation Journey as auto-advancing vertical tabs beside a photo panel. */
function JourneyProgram({ s }) {
  return (
    <section className="sec light cp-sec">
      <div className="wrap">
        <div className="capability-program-root">
          <CapabilityProgram
            id="journey"
            eyebrow={s.eyebrow}
            title={s.title}
            intro="Four stages that take AI from a business idea to a system that keeps improving."
            items={items(s).map((it, i) => ({ chip: it.step, title: it.title, text: it.description, image: JOURNEY_IMG[i] }))}
          />
        </div>
      </div>
    </section>
  );
}
