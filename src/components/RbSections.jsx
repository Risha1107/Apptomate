import { Icon } from './ui.jsx';
import { FeatureGrid, SwapSection } from './SectionLayouts.jsx';

/*
 * Section layouts used by service and industry pages. Same names and props as before,
 * rendered as static, quiet layouts in this theme:
 *   GlowGrid / PixelSet / SolutionGrid – feature grid
 *   TechStack     – numbered list
 *   PlatformCards – photo cards
 *   LayerStepper  – the layers listed in order
 *   TechLoop      – a static row of technology marks
 */
const pad = n => String(n).padStart(2, '0');

// eslint-disable-next-line no-unused-vars
export function GlowGrid({ list, theme }) {
  return <FeatureGrid list={list} cols={list.length === 4 ? 2 : 3} />;
}

// eslint-disable-next-line no-unused-vars
export function PixelSet({ list, theme }) {
  return <FeatureGrid list={list} cols={list.length === 4 ? 4 : 3} />;
}

// eslint-disable-next-line no-unused-vars
export function SolutionGrid({ list, theme }) {
  return <FeatureGrid list={list} cols={list.length % 4 === 0 ? 4 : 3} />;
}

// eslint-disable-next-line no-unused-vars
export function TechStack({ list, theme, label }) {
  return (
    <div role="group" aria-label={label}>
      <SwapSection list={list} />
    </div>
  );
}

const PLATFORM_PHOTOS = {
  'Enterprise Digital Platforms': 'photo-1634824993305-cf654e017b5c',
  'Customer Experience Platforms': 'photo-1759661966728-4a02e3c6ed91',
  'Internal Business Applications': 'photo-1760611656615-db3fad24a314',
  'Automation & Workflow Systems': 'photo-1768323275769-6615e7cfcbe4',
  'Data-Driven Business Platforms': 'photo-1763038311036-6d18805537e5',
  'Operational Intelligence Platforms': 'photo-1761195696590-3490ea770aa1',
};
const FALLBACK_PHOTOS = Object.values(PLATFORM_PHOTOS);
const photoFor = (title, i) =>
  `https://images.unsplash.com/${PLATFORM_PHOTOS[title] || FALLBACK_PHOTOS[i % FALLBACK_PHOTOS.length]}?auto=format&fit=crop&w=900&h=600&q=78`;

export function PlatformCards({ list, center = [] }) {
  return (
    <div>
      {center.length > 0 && <p className="meta platforms-kicker">{center.join(' ')}</p>}
      <ul className="grid grid--3">
        {list.map((it, i) => (
          <li key={it.title} className="card card--media">
            <div className="card-media"><img src={photoFor(it.title, i)} alt="" loading="lazy" /></div>
            <div className="card-body">
              <h3 className="h3">{it.title}</h3>
              <p className="small">{it.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

// eslint-disable-next-line no-unused-vars
export function LayerStepper({ list, theme }) {
  return (
    <ol className="layers">
      {list.map((l, i) => (
        <li key={l.title} className="layer">
          <span className="layer-n">{pad(i + 1)}</span>
          <div>
            <p className="meta">{l.layer}</p>
            <h3 className="h3">{l.title}</h3>
            <p className="small">{l.description}</p>
          </div>
          <Icon name={l.icon} />
        </li>
      ))}
    </ol>
  );
}

export function TechLoop({ items, brands = {} }) {
  return (
    <ul className="tech-row" aria-label="Technologies">
      {items.map(name => {
        const [I, color] = brands[name] || [];
        return (
          <li key={name} className="tech-logo" style={color ? { '--brand': color } : undefined}>
            {I && <I aria-hidden="true" />}
            <span>{name}</span>
          </li>
        );
      })}
    </ul>
  );
}
