import Topography from '../rb/Topography/Topography.jsx';
import { ArrowUpRight } from 'lucide-react';
import { Eyebrow, Heading } from './ui.jsx';

/*
 * Framed hero: a rounded frame filled with React Bits Topography (contour lines that
 * drift and lift under the cursor). The title sits bottom-left; the links live in a
 * notch cut into the bottom-right corner.
 */
const EMBER = '#A8483D';

export function FrameHero({ eyebrow, title, intro, links = [] }) {
  return (
    <section className="frh dark">
      <div className="frh-frame">
        <Topography
          className="frh-canvas"
          color={EMBER}
          lineCount={24}
          lineWidth={1.2}
          elevation={1.1}
          tilt={34}
          speed={0.22}
          glow={0.7}
          fog={0.45}
          depthOfField={0.35}
          brightness={1.05}
          hoverEffect="lift"
          clickEffect="pulse"
        />
        <div className="frh-shade" aria-hidden="true" />
        <div className="frh-copy">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <Heading text={title} tag="h1" className="h1 frh-title" trigger="load" delay={50} />
          {intro && <p className="lead frh-lead">{intro}</p>}
        </div>
        {links.length > 0 && (
          <nav className="frh-notch" aria-label={eyebrow ? `${eyebrow} sections` : undefined}>
            <ul>
              {links.map(l => (
                <li key={l.to}>
                  <a href={'#' + l.to}>
                    <span>{l.label}</span>
                    <ArrowUpRight size={20} strokeWidth={1.6} aria-hidden="true" />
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
