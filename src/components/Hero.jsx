import Particles from '../rb/Particles/Particles.jsx';
import MagicRings from '../rb/MagicRings/MagicRings.jsx';
import FloatingLines from '../rb/FloatingLines/FloatingLines.jsx';
import { Crumb } from './ui.jsx';
import { HeroShapes } from './HeroShapes.jsx';
import { HeroReel } from './HeroReel.jsx';

/**
 * apptomate01 page hero (light). Text on the left; on the right either the page's photo in a framed card
 * or the brand's loop-and-node mark drawn large in hairlines, which turns as the page scrolls (ScrollFx).
 * The old `fx`, `sideScrim`, `overlay` and `foot` props are accepted and ignored.
 */
export function Hero({ bg = 'none', bgPhoto, video, reel, poster, pattern = 'dots', mark = true, center = false, photo, eyebrow, title, accent, tagline, intro, actions, short, before, after }) {
  return (
    <section className={`vh ${short ? 'vh--short' : ''} ${photo ? 'vh--photo' : ''} ${!photo && !mark ? 'vh--text' : ''} ${center ? 'vh--center' : ''} ${bg === 'video' ? 'vh--video' : ''}`} aria-label={typeof title === 'string' ? title : undefined}>
      {bg === 'tile' ? (
        <div className={`vh-tile vh-tile--${pattern}`} aria-hidden="true" />
      ) : bg === 'pattern' ? (
        <HeroShapes variant={pattern} />
      ) : bg === 'photo' && bgPhoto ? (
        <div className="vh-photo-bg" aria-hidden="true"><img src={bgPhoto} alt="" /></div>
      ) : bg === 'video' && reel ? (
        <HeroReel clips={reel} poster={poster} />
      ) : bg === 'video' && video ? (
        <div className="vh-video" aria-hidden="true">
          <video src={video} poster={poster} autoPlay muted loop playsInline preload="auto"
            ref={el => { if (el && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { el.removeAttribute('autoplay'); el.pause(); } }} />
        </div>
      ) : bg === 'lines' ? (
        <div className="vh-lines" aria-hidden="true">
          <FloatingLines
            lightMode
            linesGradient={['#FF173D', '#C8102E']}
            lineWidth={1.6}
            enabledWaves={['top', 'middle', 'bottom']}
            lineCount={10}
            lineDistance={6}
            bendStrength={-0.5}
            interactive
            clickSwirl
          />
        </div>
      ) : bg === 'rings' ? (
        <div className="vh-rings" aria-hidden="true">
          <MagicRings
            theme="light"
            color="#FF173D"
            colorTwo="#C8102E"
            motion="pulse"
            baseRadius={0.46}
            ringCount={6}
            speed={1}
            lineThickness={2}
            glow={1}
            hoverScale={1.2}
            clickBurst
          />
        </div>
      ) : bg === 'particles' ? (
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
      ) : null}
      <div className="wrap vh-inner">
        <div className="vh-text">
          {before}
          {eyebrow && <Crumb current={eyebrow} />}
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
