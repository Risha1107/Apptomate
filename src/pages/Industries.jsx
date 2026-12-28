import { ArrowLeft, ArrowRight } from 'lucide-react';
import FloatingLines from '../rb/FloatingLines/FloatingLines.jsx';
import { useEffect, useRef } from 'react';
import { C } from '../lib/content.js';
import { Btn, Crumb, Icon } from '../components/ui.jsx';
import { IndustryRich } from './industry/IndustryRich.jsx';
import { industryData } from '../lib/industryData.js';
import FinanceSections from './industry/Finance.jsx';
import { FIN } from './industry/financeCopy.js';

const LIST = C.industriesIndex.map(it => ({ ...it, slug: it.link.split('/').pop() })).filter(it => C.industries[it.slug]);
const pad = n => String(n).padStart(2, '0');

/** Full-bleed photo hero in the style of the main site's industry pages: the industry's photo under a dark
 *  scrim, eyebrow, large title, tagline, intro and actions, with a rule along the foot that carries the
 *  position in the list and arrows to the previous and next industry. */
function IndustryHero({ index }) {
  const it = LIST[index];
  const base = C.industries[it.slug].hero;
  const h = it.slug === 'financial-services' ? { ...base, ...FIN.hero } : base;
  const prev = LIST[(index - 1 + LIST.length) % LIST.length];
  const next = LIST[(index + 1) % LIST.length];
  return (
    <section className="ih" aria-label={h.titleParts.join(' ')}>
      <div className="ih-lines" aria-hidden="true">
        <FloatingLines linesGradient={['#FF173D', '#7a0a1e']} lineWidth={1.4} enabledWaves={['top', 'middle', 'bottom']} lineCount={10} lineDistance={6} bendStrength={-0.5} interactive />
      </div>
      <div className="ih-scrim" aria-hidden="true" />
      <div className="wrap ih-inner" key={`t-${it.slug}`}>
        <Crumb current="Industry focus" dark />
        <h1 className="ih-title">{h.titleParts.join(' ')}</h1>
        {h.tagline && <p className="ih-tagline">{h.tagline}</p>}
        {h.intro && <p className="ih-intro">{h.intro}</p>}
        <div className="btn-row ih-actions">
          {h.ctas.map((c, i) => <Btn key={c.label} to={c.to} variant={i ? 'ghost' : 'primary'}>{c.label}</Btn>)}
        </div>
      </div>
      <div className="wrap ih-foot">
        <nav className="ih-step" aria-label="Browse industries">
          <a href={`#/industries/${prev.slug}`} aria-label={`Previous industry: ${prev.title}`}><ArrowLeft size={16} /></a>
          <span className="ih-count" aria-hidden="true"><b>{pad(index + 1)}</b><small>/{pad(LIST.length)}</small></span>
          <a href={`#/industries/${next.slug}`} aria-label={`Next industry: ${next.title}`}><span className="ih-next">{next.title}</span><ArrowRight size={16} /></a>
        </nav>
      </div>
    </section>
  );
}

/** Pinned bar under the header listing every industry; the open one is filled red and kept in view. */
function IndustryTabs({ index }) {
  const bar = useRef(null);
  useEffect(() => {
    const el = bar.current?.querySelector('.is-on');
    el?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, [index]);
  return (
    <div className="it-bar">
      <div className="wrap">
        <nav ref={bar} className="it-tabs" aria-label="Industries">
          {LIST.map((it, i) => (
            <a key={it.slug} href={`#/industries/${it.slug}`} className={`it-tab ${i === index ? 'is-on' : ''}`} aria-current={i === index ? 'page' : undefined}>
              <Icon name={it.icon} />{it.title}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}

/** One page for every industry: the hero and content follow the industry picked in the bar (or in the URL). */
export default function Industries({ slug }) {
  const found = LIST.findIndex(it => it.slug === slug);
  const index = found < 0 ? 0 : found;
  return (
    <div className="ind-page">
      <IndustryHero index={index} />
      <IndustryTabs index={index} />
      {LIST[index].slug === 'financial-services' ? <FinanceSections /> : <IndustryRich key={LIST[index].slug} D={industryData(LIST[index].slug)} />}
    </div>
  );
}
