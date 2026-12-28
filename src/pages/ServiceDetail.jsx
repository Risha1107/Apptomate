import { SiGooglecloud } from 'react-icons/si';
import { FaAws } from 'react-icons/fa6';
import { VscAzure } from 'react-icons/vsc';
import { ArrowUpRight } from 'lucide-react';
import { C } from '../lib/content.js';
import { Hero } from '../components/Hero.jsx';
import { Btn, Heading, Icon } from '../components/ui.jsx';
import { casesFor, outcomeOf } from '../lib/cases.js';
import { CtaBlock } from './Home.jsx';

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
      <Heading text={title} />
      {intro && <p className="svm-intro">{intro}</p>}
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
          <span className="svm-ico"><Icon name={it.icon} /></span>
          <h3 className="svm-title">{it.title}</h3>
          <p className="svm-text">{it.description}</p>
        </li>
      ))}
    </ul>
  );
}

function Providers({ list }) {
  return (
    <ul className="svm-grid svm-grid--3 svm-prov">
      {list.map(p => {
        const I = PROVIDER_ICON[p.logo];
        return (
          <li key={p.name} data-reveal>
            <span className="svm-prov-logo">{I && <I aria-hidden="true" />}</span>
            <h3 className="svm-title">{p.name}</h3>
            <p className="svm-text">{p.short}</p>
          </li>
        );
      })}
    </ul>
  );
}

function Body({ s }) {
  const list = items(s);
  const first = list[0] || {};
  if (s.blocks.some(b => b.type === 'cloudLogos') || first.logo) return <Providers list={list} />;
  if (first.layer || first.stage || first.step) return <Steps list={list} />;
  if (first.image || first.tags || first.gradient) return <Rows list={list} />;
  return <Grid list={list} />;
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
        const cta = ctaOf(s);
        return (
          <section key={s.title} className={`sec svm-sec ${i % 2 ? 'svm-sec--alt' : ''}`}>
            <div className="wrap">
              <Head title={s.title} intro={s.intro} />
              <Body s={s} />
              {cta && <div className="svm-cta"><Btn to={cta.to} variant="ghost">{cta.label}</Btn></div>}
            </div>
          </section>
        );
      })}
      <Work cases={casesFor({ service: slug })} />
      <CtaBlock title={P.close.title} text={P.close.text} cta={P.close.cta.label} to={P.close.cta.to} />
    </>
  );
}
