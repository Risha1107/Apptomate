import { useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { Icon } from './ui.jsx';

/*
 * apptomate01 section components (light theme). One data shape everywhere:
 * { title, description, icon, layer?, stage?, step?, image?, tags? }.
 * The export names are kept so every page picks the new components up:
 *   GlowGrid      → FeatureGrid   hairline cards, icon chip, number; border turns red on hover
 *   PixelSet      → IndexRows     editorial numbered rows (title left, text right)
 *   TechStack     → TabPanel      vertical tabs and one large panel (click / arrow keys)
 *   LayerStepper  → TabPanel      same, with each layer's tag
 *   PlatformCards → PhotoCards    photo cards with copy under the image
 *   SolutionGrid  → Spotlight     one featured card in dusty rose plus a compact list
 *   TechLoop      → LogoChips     static chips with each technology's own mark
 */
const pad = n => String(n).padStart(2, '0');

/* ---------- feature grid ---------- */
export function FeatureGrid({ list }) {
  return (
    <ul className={`fgrid fgrid--${list.length % 3 === 0 ? 3 : list.length % 2 === 0 ? 2 : 3}`}>
      {list.map((it, i) => (
        <li key={it.title} className="fcard" data-reveal style={{ '--d': `${(i % 3) * 70}ms` }}>
          <div className="fcard-top">
            <span className="chip-ico"><Icon name={it.icon} /></span>
            <span className="fcard-num">{pad(i + 1)}</span>
          </div>
          <h3 className="fcard-title">{it.title}</h3>
          {it.description && <p className="fcard-text">{it.description}</p>}
        </li>
      ))}
    </ul>
  );
}
export const GlowGrid = FeatureGrid;

/* ---------- numbered editorial rows ---------- */
export function IndexRows({ list }) {
  return (
    <ol className="irows">
      {list.map((it, i) => (
        <li key={it.title} className="irow" data-reveal>
          <span className="irow-num">{pad(i + 1)}</span>
          <h3 className="irow-title">
            <span className="chip-ico chip-ico--sm"><Icon name={it.icon} /></span>
            {it.title}
          </h3>
          <p className="irow-text">{it.description}</p>
        </li>
      ))}
    </ol>
  );
}
export const PixelSet = IndexRows;

/* ---------- tabs ---------- */
export function TabPanel({ list, label = 'Topics' }) {
  const [on, setOn] = useState(0);
  const it = list[on];
  const key = e => {
    const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (on + d + list.length) % list.length;
    setOn(n);
    e.currentTarget.parentElement.children[n]?.focus();
  };
  return (
    <div className="tabs" data-reveal>
      <div className="tabs-list" role="tablist" aria-label={label} aria-orientation="vertical">
        {list.map((t, i) => (
          <button
            key={t.title}
            type="button"
            role="tab"
            id={`tab-${pad(i)}-${t.title.length}`}
            aria-selected={i === on}
            tabIndex={i === on ? 0 : -1}
            className={`tab ${i === on ? 'is-on' : ''}`}
            onClick={() => setOn(i)}
            onKeyDown={key}
          >
            <span className="tab-num">{pad(i + 1)}</span>
            <span className="tab-title">{t.title}</span>
          </button>
        ))}
      </div>
      <div className="tabs-panel" role="tabpanel" key={on}>
        <div className="tabs-panel-top">
          <span className="chip-ico chip-ico--lg"><Icon name={it.icon} /></span>
          <span className="tabs-count">{pad(on + 1)} / {pad(list.length)}</span>
        </div>
        {it.layer && <p className="tabs-tag">{it.layer}</p>}
        <h3 className="tabs-title">{it.title}</h3>
        <p className="tabs-text">{it.description}</p>
        <div className="tabs-progress" aria-hidden="true"><i style={{ width: `${((on + 1) / list.length) * 100}%` }} /></div>
      </div>
    </div>
  );
}
export const TechStack = ({ list, label }) => <TabPanel list={list} label={label} />;
export const LayerStepper = ({ list }) => <TabPanel list={list} label="Layers" />;

/* ---------- photo cards ---------- */
const PLATFORM_PHOTOS = {
  'Enterprise Digital Platforms': 'photo-1634824993305-cf654e017b5c',
  'Customer Experience Platforms': 'photo-1759661966728-4a02e3c6ed91',
  'Internal Business Applications': 'photo-1760611656615-db3fad24a314',
  'Automation & Workflow Systems': 'photo-1768323275769-6615e7cfcbe4',
  'Data-Driven Business Platforms': 'photo-1763038311036-6d18805537e5',
  'Operational Intelligence Platforms': 'photo-1761195696590-3490ea770aa1',
};
const FALLBACK_PHOTOS = Object.values(PLATFORM_PHOTOS);
const photoFor = (title, i, w, h) =>
  `https://images.unsplash.com/${PLATFORM_PHOTOS[title] || FALLBACK_PHOTOS[i % FALLBACK_PHOTOS.length]}?auto=format&fit=crop&w=${w}&h=${h}&q=78`;

export function PhotoCards({ list, center = [] }) {
  return (
    <>
      {center.length > 0 && (
        <ul className="pc-labels">{center.map(c => <li key={c}>{c}</li>)}</ul>
      )}
      <ul className="pcards">
        {list.map((it, i) => (
          <li key={it.title} className="pcard" data-reveal style={{ '--d': `${(i % 3) * 70}ms` }}>
            <div className="photo pcard-photo">
              <img src={photoFor(it.title, i, 900, 640)} alt="" loading="lazy" decoding="async" />
            </div>
            <div className="pcard-body">
              <h3 className="pcard-title">{it.title}</h3>
              <p className="pcard-text">{it.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
export const PlatformCards = PhotoCards;

/* ---------- spotlight: one featured, the rest as a compact list ---------- */
export function Spotlight({ list }) {
  const [on, setOn] = useState(0);
  const it = list[on];
  return (
    <div className="spot" data-reveal>
      <div className="spot-feature" key={on}>
        <span className="spot-big" aria-hidden="true">{pad(on + 1)}</span>
        <span className="chip-ico chip-ico--lg chip-ico--solid"><Icon name={it.icon} /></span>
        <h3 className="spot-title">{it.title}</h3>
        <p className="spot-text">{it.description}</p>
      </div>
      <ul className="spot-list">
        {list.map((x, i) => (
          <li key={x.title}>
            <button type="button" className={`spot-item ${i === on ? 'is-on' : ''}`} aria-pressed={i === on} onClick={() => setOn(i)} onPointerEnter={() => setOn(i)}>
              <span className="spot-item-num">{pad(i + 1)}</span>
              <span className="spot-item-title">{x.title}</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export const SolutionGrid = Spotlight;

/* ---------- accordion ---------- */
export function Accordion({ list }) {
  const [open, setOpen] = useState(0);
  return (
    <ul className="acc" data-reveal>
      {list.map((it, i) => {
        const on = i === open;
        const id = `acc-${pad(i)}-${it.title.length}`;
        return (
          <li key={it.title} className={`acc-item ${on ? 'is-open' : ''}`}>
            <h3>
              <button type="button" className="acc-btn" aria-expanded={on} aria-controls={id} onClick={() => setOpen(on ? -1 : i)}>
                <span className="acc-num">{pad(i + 1)}</span>
                <span className="acc-title">{it.title}</span>
                <span className="acc-plus" aria-hidden="true"><Plus size={18} strokeWidth={2.2} /></span>
              </button>
            </h3>
            <div className="acc-panel" id={id} role="region">
              <div className="acc-inner">
                <span className="chip-ico"><Icon name={it.icon} /></span>
                <p>{it.description}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/* ---------- static technology chips ---------- */
export function TechLoop({ items, brands = {} }) {
  return (
    <ul className="lchips" aria-label="Technologies">
      {items.map(name => {
        const [I, col] = brands[name] || [];
        return (
          <li key={name} className="lchip">
            {I ? <I style={{ color: col }} aria-hidden="true" /> : <span className="lchip-dot" aria-hidden="true" />}
            <span>{name}</span>
          </li>
        );
      })}
    </ul>
  );
}
