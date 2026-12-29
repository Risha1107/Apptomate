import { SiGooglecloud } from 'react-icons/si';
import { FaAws } from 'react-icons/fa6';
import { VscAzure } from 'react-icons/vsc';
import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import { C } from '../lib/content.js';
import { Hero } from '../components/Hero.jsx';
import { Btn, Icon } from '../components/ui.jsx';
import { casesFor, outcomeOf } from '../lib/cases.js';
import { CtaBlock } from './Home.jsx';
import DigitalEngineering from './DigitalEngineering.jsx';
import ArtificialIntelligence from './ArtificialIntelligence.jsx';
import Cloud from './Cloud.jsx';
import Engineering from './Engineering.jsx';

/* Service pages (Digital Engineering, AI, Cloud, Engineering): clean and minimal, no images.
   Every section uses one of four quiet patterns: numbered steps, capability rows, a hairline
   grid, or provider cells. */

const PROVIDER_ICON = { aws: FaAws, azure: VscAzure, gcp: SiGooglecloud };
const items = s => s.blocks.find(b => b.type === 'items')?.items || [];
const ctaOf = s => s.blocks.find(b => b.type === 'cta');
const pad = n => String(n).padStart(2, '0');

function Head({ title, intro }) {
  return (
    <div className="svm-head">
      <h2 className="fs-title">{title}</h2>
      {intro && <p className="fs-intro">{intro}</p>}
    </div>
  );
}

/** Lifecycle, journey, pipeline and framework layers as numbered columns on one hairline. */
function Steps({ list }) {
  return (
    <ol className="svm-steps">
      {list.map((it, i) => (
        <li key={it.title} data-reveal style={{ '--d': `${i * 70}ms` }}>
          <span className="svm-step-n">{it.layer || it.stage || it.step || pad(i + 1)}</span>
          <h3 className="svm-title">{it.title}</h3>
          <p className="svm-text">{it.description}</p>
        </li>
      ))}
    </ol>
  );
}

/** Main capabilities as full-width rows: number and title on the left, detail on the right. */
function Rows({ list }) {
  return (
    <ul className="svm-rows">
      {list.map((it, i) => (
        <li key={it.title} data-reveal style={{ '--d': `${i * 60}ms` }}>
          <span className="svm-row-n">{pad(i + 1)}</span>
          <h3 className="svm-row-title">{it.title}</h3>
          <div>
            <p className="svm-text">{it.description}</p>
            {it.tags?.length > 0 && <ul className="svm-tags">{it.tags.map(t => <li key={t}>{t}</li>)}</ul>}
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Everything else as a hairline grid of small icon, title and text. */
function Grid({ list }) {
  const cols = list.length % 4 === 0 && list.length > 4 ? 4 : 3;
  return (
    <ul className={`svm-grid svm-grid--${cols}`}>
      {list.map((it, i) => (
        <li key={it.title} data-reveal style={{ '--d': `${(i % cols) * 60}ms` }}>
          <span className="svm-mark" aria-hidden="true">{pad(i + 1)}</span>
          <h3 className="svm-title">{it.title}</h3>
          <p className="svm-text">{it.description}</p>
        </li>
      ))}
    </ul>
  );
}

function Providers({ list }) {
  return (
    <ul className="svm-prov">
      {list.map(p => {
        const I = PROVIDER_ICON[p.logo];
        return (
          <li key={p.name} data-reveal>
            <span className="svm-prov-logo">{I && <I aria-hidden="true" />}</span>
            <div><h3 className="svm-title">{p.name}</h3><p className="svm-text">{p.short}</p></div>
          </li>
        );
      })}
    </ul>
  );
}

/** Two-column list: icon beside title and text, separated by thin lines. */
function List2({ list }) {
  return (
    <ul className="svm-list2">
      {list.map((it, i) => (
        <li key={it.title} data-reveal style={{ '--d': `${(i % 2) * 60}ms` }}>
          <span className="svm-idx" aria-hidden="true">{pad(i + 1)}</span>
          <div><h3 className="svm-title">{it.title}</h3><p className="svm-text">{it.description}</p></div>
        </li>
      ))}
    </ul>
  );
}

/** Lead item set large on the left, the rest as a compact list on the right. */
function Lead({ list }) {
  const [first, ...rest] = list;
  return (
    <div className="svm-lead">
      <div className="svm-lead-main" data-reveal>
        <span className="svm-ico"><Icon name={first.icon} /></span>
        <h3 className="svm-lead-title">{first.title}</h3>
        <p className="svm-text">{first.description}</p>
      </div>
      <ul className="svm-lead-list">
        {rest.map((it, i) => (
          <li key={it.title} data-reveal style={{ '--d': `${i * 50}ms` }}>
            <h3 className="svm-title">{it.title}</h3>
            <p className="svm-text">{it.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Soft cards with a large faint number in the corner. */
function Cards({ list }) {
  return (
    <ul className="svm-cards">
      {list.map((it, i) => (
        <li key={it.title} data-reveal style={{ '--d': `${(i % 3) * 60}ms` }}>
          <span className="svm-card-n" aria-hidden="true">{pad(i + 1)}</span>
          <h3 className="svm-title">{it.title}</h3>
          <p className="svm-text">{it.description}</p>
        </li>
      ))}
    </ul>
  );
}

/** Accordion rows: one open at a time, opening on hover or click. */
function Accordion({ list }) {
  const [open, setOpen] = useState(0);
  return (
    <ul className="svm-acc">
      {list.map((it, i) => (
        <li key={it.title} className={open === i ? 'is-open' : ''} onMouseEnter={() => setOpen(i)}>
          <button type="button" aria-expanded={open === i} onClick={() => setOpen(i)}>
            <span className="svm-idx" aria-hidden="true">{pad(i + 1)}</span>
            <span className="svm-acc-title">{it.title}</span>
            <Plus className="svm-acc-plus" size={18} aria-hidden="true" />
          </button>
          <div className="svm-acc-body"><div><p className="svm-text">{it.description}</p>
            {it.tags?.length > 0 && <ul className="svm-tags">{it.tags.map(x => <li key={x}>{x}</li>)}</ul>}</div></div>
        </li>
      ))}
    </ul>
  );
}

/** Vertical timeline: a thin line with numbered stops. */
function Timeline({ list }) {
  return (
    <ol className="svm-vt">
      {list.map((it, i) => (
        <li key={it.title} data-reveal style={{ '--d': `${i * 60}ms` }}>
          <span className="svm-vt-dot">{pad(i + 1)}</span>
          <div><h3 className="svm-title">{it.title}</h3><p className="svm-text">{it.description}</p></div>
        </li>
      ))}
    </ol>
  );
}

// Product names written in lowercase on purpose.
const KEEP_CASE = new Set(['scikit-learn']);

/** Splits "A, B, and C for purpose." into the named technologies and what they are for. */
function techOf(text) {
  const clean = text.replace(/\.$/, '');
  const at = clean.indexOf(' for ');
  const names = at > -1 ? clean.slice(0, at) : clean;
  const use = at > -1 ? clean.slice(at + 1) : '';
  return { names: names.split(/,\s*(?:and\s+)?/).map(x => x.trim()).filter(Boolean).map(x => (KEEP_CASE.has(x) ? x : x[0].toUpperCase() + x.slice(1))), use };
}

/** A technology stack sheet: each layer on its own row with the named technologies as tags. */
function Stack({ list }) {
  return (
    <div className="svm-stack">
      <div className="svm-stack-head" aria-hidden="true"><span>Layer</span><span>Technologies</span></div>
      <ul>
        {list.map((it, i) => {
          const { names, use } = techOf(it.description);
          return (
            <li key={it.title} data-reveal style={{ '--d': `${i * 50}ms` }}>
              <div className="svm-stack-layer">
                <span className="svm-idx" aria-hidden="true">{pad(i + 1)}</span>
                <div><h3 className="svm-title">{it.title}</h3>{use && <p className="svm-stack-use">{use[0].toUpperCase() + use.slice(1)}</p>}</div>
              </div>
              <ul className="svm-stack-tags">{names.map(n => <li key={n}>{n}</li>)}</ul>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Practice tabs: names listed on the left, the selected one shown large on the right. */
function Tabs({ list }) {
  const [on, setOn] = useState(0);
  const cur = list[on];
  return (
    <div className="svm-tabs">
      <ul className="svm-tabs-list" role="tablist" aria-orientation="vertical">
        {list.map((it, i) => (
          <li key={it.title}>
            <button type="button" role="tab" aria-selected={on === i} className={on === i ? 'is-on' : ''} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)}>
              <span className="svm-tabs-n">{pad(i + 1)}</span>{it.title}
            </button>
          </li>
        ))}
      </ul>
      <div className="svm-tabs-panel" role="tabpanel" key={cur.title}>
        <span className="svm-ico"><Icon name={cur.icon} /></span>
        <h3 className="svm-lead-title">{cur.title}</h3>
        <p className="svm-text">{cur.description}</p>
        <span className="svm-tabs-count">{pad(on + 1)} / {pad(list.length)}</span>
      </div>
    </div>
  );
}

/** Practices as a horizontal rail of tall cards, moved with arrow buttons or by scrolling. */
function Rail({ list }) {
  const ref = useRef(null);
  const move = dir => {
    const el = ref.current; if (!el) return;
    const card = el.querySelector('li');
    el.scrollBy({ left: dir * ((card ? card.offsetWidth : 320) + 16), behavior: 'smooth' });
  };
  return (
    <div className="svm-rail">
      <ul ref={ref} className="svm-rail-track">
        {list.map((it, i) => (
          <li key={it.title} data-reveal style={{ '--d': `${i * 60}ms` }}>
            <span className="svm-rail-n">{pad(i + 1)}</span>
            <div>
              <h3 className="svm-lead-title">{it.title}</h3>
              <p className="svm-text">{it.description}</p>
            </div>
            <span className="svm-rail-of">{pad(i + 1)} / {pad(list.length)}</span>
          </li>
        ))}
      </ul>
      <div className="svm-rail-nav">
        <button type="button" aria-label="Previous" onClick={() => move(-1)}><ArrowLeft size={18} /></button>
        <button type="button" aria-label="Next" onClick={() => move(1)}><ArrowRight size={18} /></button>
      </div>
    </div>
  );
}

/** Stack explorer: the layers stacked on the left; the one you point at is described on the right. */
function Explorer({ list }) {
  const [on, setOn] = useState(0);
  const cur = list[on];
  return (
    <div className="svm-sx">
      <ol className="svm-sx-layers" role="tablist" aria-orientation="vertical">
        {list.map((it, i) => (
          <li key={it.title} style={{ '--i': i }}>
            <button type="button" role="tab" aria-selected={on === i} className={on === i ? 'is-on' : ''} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)}>
              <span className="svm-sx-n">{pad(i + 1)}</span>
              <span className="svm-sx-name">{it.title}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="svm-sx-panel" role="tabpanel" key={cur.title}>
        <span className="svm-sx-big">{pad(on + 1)}</span>
        <p className="svm-sx-k">Layer {pad(on + 1)} of {pad(list.length)}</p>
        <h3 className="svm-lead-title">{cur.title}</h3>
        <p className="svm-text">{cur.description}</p>
      </div>
    </div>
  );
}

/** Outcomes as large statements, no cards or boxes: number, headline, and one line of detail. */
function Statements({ list }) {
  return (
    <ol className="svm-st">
      {list.map((it, i) => (
        <li key={it.title} data-reveal style={{ '--d': `${i * 60}ms` }}>
          <span className="svm-st-n">{pad(i + 1)}</span>
          <h3 className="svm-st-title">{it.title}</h3>
          <p className="svm-text">{it.description}</p>
        </li>
      ))}
    </ol>
  );
}

/** Outcomes on one dark panel: a large number, the title and a line of text in each cell. */
function Impact({ list }) {
  return (
    <div className="svm-impact">
      <ul>
        {list.map((it, i) => (
          <li key={it.title} data-reveal style={{ '--d': `${(i % 3) * 60}ms` }}>
            <span className="svm-impact-n">{pad(i + 1)}</span>
            <h3 className="svm-title">{it.title}</h3>
            <p className="svm-text">{it.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Benefits as centred columns split by thin vertical lines. */
function Centered({ list }) {
  return (
    <ul className="svm-center">
      {list.map((it, i) => (
        <li key={it.title} data-reveal style={{ '--d': `${(i % 3) * 60}ms` }}>
          <span className="svm-num" aria-hidden="true">{pad(i + 1)}</span>
          <h3 className="svm-title">{it.title}</h3>
          <p className="svm-text">{it.description}</p>
        </li>
      ))}
    </ul>
  );
}

/** Bento: the first item as a tall dark tile, the rest as light tiles around it. */
function Bento({ list }) {
  return (
    <ul className="svm-bento">
      {list.map((it, i) => (
        <li key={it.title} className={i === 0 ? 'is-lead' : ''} data-reveal style={{ '--d': `${(i % 3) * 60}ms` }}>
          {i === 0 ? <span className="svm-ico"><Icon name={it.icon} /></span> : <span className="svm-mark" aria-hidden="true">{pad(i + 1)}</span>}
          <div><h3 className={i === 0 ? 'svm-lead-title' : 'svm-title'}>{it.title}</h3><p className="svm-text">{it.description}</p></div>
        </li>
      ))}
    </ul>
  );
}

// Sections given a layout of their own by name.
const BY_TITLE = {
  'AI Technology Ecosystem': 'stack',
  'Engineering for the Future': 'accordion',
  'Business Impact': 'statements',
  'Technology Driving Digital Engineering': 'explorer',
  'Why Businesses Move to the Cloud': 'centered',
  'What Our Engineering Enables': 'bento',
};

const LAYOUTS = { statements: Statements, explorer: Explorer, rail: Rail, impact: Impact, stack: Stack, tabs: Tabs, centered: Centered, bento: Bento,  providers: Providers, steps: Steps, timeline: Timeline, rows: Rows, accordion: Accordion, grid: Grid, list2: List2, lead: Lead, cards: Cards };

/** Best-fitting layouts for a section, most suitable first. */
function prefsFor(s) {
  const first = items(s)[0] || {};
  if (s.blocks.some(b => b.type === 'cloudLogos') || first.logo) return ['providers'];
  if (first.layer || first.stage || first.step) return ['steps', 'timeline', 'cards'];
  if (first.image || first.tags || first.gradient) return ['rows', 'accordion', 'lead'];
  return ['grid', 'list2', 'lead', 'cards', 'accordion', 'timeline'];
}

/** Gives each section of a page its own layout: no two sections on one page share one. */
function assignLayouts(sections) {
  const used = new Set();
  return sections.map(s => {
    const named = BY_TITLE[s.title];
    if (named && !used.has(named)) { used.add(named); return named; }
    const all = [...prefsFor(s), 'grid', 'list2', 'cards', 'lead', 'accordion', 'timeline', 'rows'];
    const pick = all.find(k => !used.has(k)) || all[0];
    used.add(pick);
    return pick;
  });
}

/** Related case studies without photos, in the same minimal card style as the Case Studies page. */
function Work({ cases }) {
  if (!cases.length) return null;
  return (
    <section className="sec svm-sec">
      <div className="wrap">
        <Head title="Related Work" intro="Projects where we delivered this service, and what changed for the client." />
        <ul className="svm-work">
          {cases.slice(0, 3).map((cs, i) => (
            <li key={cs.slug} data-reveal style={{ '--d': `${i * 70}ms` }}>
              <a className="svm-case" href={`#/case-studies/${cs.slug}`}>
                <span className="svm-case-k">{cs.industry}</span>
                <h3 className="svm-title">{cs.title}</h3>
                <p className="svm-text">{cs.summary}</p>
                {outcomeOf(cs) && <div className="svm-case-out"><b>The outcome</b><p>{outcomeOf(cs)}</p></div>}
                <span className="svm-more">Read case study<ArrowUpRight size={15} aria-hidden="true" /></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function ServiceDetail({ slug }) {
  if (slug === 'digital-engineering') return <DigitalEngineering work={<Work cases={casesFor({ service: slug })} />} />;
  if (slug === 'artificial-intelligence') return <ArtificialIntelligence work={<Work cases={casesFor({ service: slug })} />} />;
  if (slug === 'cloud') return <Cloud work={<Work cases={casesFor({ service: slug })} />} />;
  if (slug === 'engineering') return <Engineering work={<Work cases={casesFor({ service: slug })} />} />;
  const P = C.services[slug];
  const h = P.hero;
  const layouts = assignLayouts(P.sections);
  return (
    <div className={`svm-page svm-page--${slug}`}>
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
        const cta = ctaOf(s);
        const Body = LAYOUTS[layouts[i]];
        return (
          <section key={s.title} className={`sec svm-sec svm-sec--${layouts[i]} ${i % 2 ? 'svm-sec--alt' : ''}`}>
            <div className="wrap">
              <Head title={s.title} intro={s.intro} />
              <Body list={items(s)} />
              {cta && <div className="svm-cta"><Btn to={cta.to} variant="ghost">{cta.label}</Btn></div>}
            </div>
          </section>
        );
      })}
      <Work cases={casesFor({ service: slug })} />
      <CtaBlock title={P.close.title} text={P.close.text} cta={P.close.cta.label} to={P.close.cta.to} />
    </div>
  );
}
