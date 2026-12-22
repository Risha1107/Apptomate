import Particles from '../rb/Particles/Particles.jsx';
import CursorGrid from '../rb/CursorGrid/CursorGrid.jsx';
import PixelTrail from '../rb/PixelTrail/PixelTrail.jsx';

/**
 * apptomate01 page hero (light). Text on the left; on the right either the page's photo in a framed card
 * or the brand's loop-and-node mark drawn large in hairlines, which turns as the page scrolls (ScrollFx).
 * The old `fx`, `sideScrim`, `overlay` and `foot` props are accepted and ignored.
 */
export function Hero({ bg = 'grid', mark = true, photo, eyebrow, title, accent, tagline, intro, actions, short, before, after }) {
  return (
    <section className={`vh ${short ? 'vh--short' : ''} ${photo ? 'vh--photo' : ''} ${!photo && !mark ? 'vh--text' : ''}`} aria-label={typeof title === 'string' ? title : undefined}>
      {bg === 'pixels' ? (
        <>
          <div className="vh-grid" aria-hidden="true" />
          <div className="vh-pixels" aria-hidden="true">
            <PixelTrail
              gridSize={50}
              trailSize={0.1}
              maxAge={500}
              interpolate={5}
              color="#FF173D"
              trailColor="#FF173D"
              gooeyFilter={{ strength: 2 }}
            />
          </div>
        </>
      ) : bg === 'particles' ? (
        <>
          <div className="vh-grid" aria-hidden="true" />
          <div className="vh-particles vh-particles--soft" aria-hidden="true">
            <Particles
              particleColors={['#FF173D', '#FF173D', '#0B0B0C']}
              particleCount={320}
              particleSpread={10}
              speed={0.1}
              particleBaseSize={520}
              glow={0}
              twinkle={0.3}
              moveParticlesOnHover
              hoverEffect="parallax"
            />
          </div>
        </>
      ) : (
        <div className="vh-cursor-grid" aria-hidden="true">
          <CursorGrid
            lightMode
            cellSize={60}
            color="#FF173D"
            gridColor="#0B0B0C"
            highlight="area"
            gridStyle="lines"
            radius={140}
            holdTime={400}
            fadeDuration={800}
            fillOpacity={0.06}
            gridOpacity={0.08}
            spotlight={0.6}
            clickPulse
          />
        </div>
      )}
      <div className="wrap vh-inner">
        <div className="vh-text">
          {before}
          {eyebrow && <p className="vh-eyebrow"><span>{eyebrow}</span></p>}
          <h1 className="vh-title" data-reveal="load">
            {title}
            {accent && <> <span className="vh-accent">{accent}</span></>}
          </h1>
          {tagline && <p className="vh-tagline" data-reveal="load">{tagline}</p>}
          {intro && <p className="vh-intro" data-reveal="load">{intro}</p>}
          {actions && <div className="btn-row" data-reveal="load">{actions}</div>}
          {after}
        </div>
        {(photo || mark) && <div className="vh-media" aria-hidden={photo ? undefined : 'true'}>
          {photo ? (
            <figure className="vh-photo photo">
              <img src={photo.src} alt={photo.alt || ''} />
              <figcaption className="vh-photo-tag"><i />{typeof title === 'string' && title.length < 40 ? title : 'Apptomate'}</figcaption>
            </figure>
          ) : (
            <OrbitMark />
          )}
        </div>}
      </div>
    </section>
  );
}

/** The loop-and-node mark at hero scale: three hairline rings and the open loop closing on a red node. */
export function OrbitMark() {
  return (
    <svg className="orbit" viewBox="0 0 400 400" fill="none">
      <circle className="orbit-ring" cx="200" cy="200" r="190" />
      <circle className="orbit-ring orbit-ring--dash" cx="200" cy="200" r="150" />
      <circle className="orbit-ring" cx="200" cy="200" r="110" />
      <g className="orbit-spin">
        <path className="orbit-loop" d="M200 68.75A131.25 131.25 0 1 0 331.25 200" />
        <circle className="orbit-node" cx="307.5" cy="92.5" r="32" />
      </g>
      <circle className="orbit-dot" cx="200" cy="10" r="5" />
      <circle className="orbit-dot" cx="390" cy="200" r="4" />
      <circle className="orbit-dot" cx="56" cy="306" r="4" />
    </svg>
  );
}
