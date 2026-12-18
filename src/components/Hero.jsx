import { Eyebrow, Heading } from './ui.jsx';
import ShinyText from '../rb/ShinyText/ShinyText.jsx';

/**
 * Page hero: one React Bits background (or a photo), title that splits in on load,
 * tagline/intro and actions. Fills the first screen alone.
 */
export function Hero({ fx, photo, eyebrow, title, accent, tagline, intro, actions, short, sideScrim, before, after, overlay, foot = true }) {
  return (
    <section className={`hero ${short ? 'hero--short' : ''}`} aria-label={typeof title === 'string' ? title : undefined}>
      {photo && (
        <div className="hero-photo">
          <img src={photo.src} alt={photo.alt || ''} />
        </div>
      )}
      {fx && <div className="hero-fx">{fx}</div>}
      <div className={`hero-scrim ${sideScrim ? 'hero-scrim--side' : ''}`} />
      {overlay}
      <div className="wrap">
        <div className="hero-body">
          {before}
          {eyebrow && (
            <Eyebrow>
              <ShinyText text={eyebrow} color="rgba(243,241,236,.62)" shineColor="#7FE3F0" speed={3.2} delay={1} />
            </Eyebrow>
          )}
          {/* One h1 carries the whole title (accent included); the animated lines are presentational. */}
          <h1 className="hero-title" aria-label={accent ? `${title} ${accent}` : title}>
            <span className="hero-line" aria-hidden="true">
              <Heading text={title} tag="span" className="h1" trigger="load" delay={55} />
            </span>
            {accent && (
              <span className="hero-line" aria-hidden="true">
                <Heading text={accent} tag="span" className="h1 accent-line" trigger="load" delay={55} />
              </span>
            )}
          </h1>
          <div className="hero-side" data-enter>
            {tagline && <p className="hero-tagline">{tagline}</p>}
            {intro && <p className="lead">{intro}</p>}
            {actions && <div className="btn-row">{actions}</div>}
          </div>
          {after}
        </div>
        {foot && (
          <div className="hero-foot">
            <span className="mono">Apptomate</span>
            <span className="scroll-cue mono">
              <i />
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
