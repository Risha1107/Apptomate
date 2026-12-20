import { ArrowUpRight } from 'lucide-react';
import { Eyebrow } from './ui.jsx';

/** Hero with a short list of section links on the right (Insights). */
export function FrameHero({ eyebrow, title, intro, links = [] }) {
  return (
    <section className="hero hero--links">
      <div className="wrap hero-split">
        <div className="hero-body">
          {eyebrow && <Eyebrow className="hero-label">{eyebrow}</Eyebrow>}
          <h1 className="h1 hero-title">{title}</h1>
          {intro && (
            <div className="hero-side">
              <p className="lead">{intro}</p>
            </div>
          )}
        </div>
        {links.length > 0 && (
          <nav className="hero-links" aria-label={eyebrow ? `${eyebrow} sections` : undefined}>
            <ul>
              {links.map(l => (
                <li key={l.to}>
                  <a href={'#' + l.to}>
                    <span>{l.label}</span>
                    <ArrowUpRight size={18} strokeWidth={1.8} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </section>
  );
}
