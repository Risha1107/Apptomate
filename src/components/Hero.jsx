import { Eyebrow } from './ui.jsx';

/**
 * Page hero: section name, title (with an optional second line), tagline/intro and actions,
 * then the page photo framed below. No background effects in this theme.
 */
// eslint-disable-next-line no-unused-vars
export function Hero({ fx, photo, eyebrow, title, accent, tagline, intro, actions, short, sideScrim, before, after, overlay, foot }) {
  return (
    <section className={`hero ${short ? 'hero--short' : ''}`} aria-label={typeof title === 'string' ? title : undefined}>
      <div className="wrap">
        <div className="hero-body">
          {before}
          {eyebrow && <Eyebrow className="hero-label">{eyebrow}</Eyebrow>}
          <h1 className="h1 hero-title">
            {title}
            {accent && <span className="hero-accent"> {accent}</span>}
          </h1>
          {(tagline || intro || actions) && (
            <div className="hero-side">
              {tagline && <p className="hero-tagline">{tagline}</p>}
              {intro && <p className="lead">{intro}</p>}
              {actions && <div className="btn-row">{actions}</div>}
            </div>
          )}
          {after}
        </div>
        {photo && (
          <div className="hero-photo">
            <img src={photo.src} alt={photo.alt || ''} />
          </div>
        )}
      </div>
    </section>
  );
}
