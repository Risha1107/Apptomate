import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Btn } from './ui.jsx';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Scroll-driven closing scene. The stage pins while you scroll through about 3 screens:
 * 1. Paper background; an ember sun rises from below. The lead line is sharp ink and the key line is blurred cream.
 * 2. The sun swells to fill the screen and the key line sharpens.
 * 3. Night falls from the top, the lead line blurs away, and the key line settles centre.
 * 4. The text and action rise in, ending on the footer's ink so the page flows straight into it.
 */
export default function SunriseScene({ lead, keyLine, text, cta, to = '/contact' }) {
  const root = useRef(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) {
        root.current.classList.add('is-static');
        return;
      }
      const q = gsap.utils.selector(root);
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.6 },
      });
      // 0 → .46: sunrise
      tl.fromTo(q('.sun'), { yPercent: 44, scaleX: 0.95, scaleY: 0.62 }, { yPercent: -4, scaleX: 3.1, scaleY: 3.1, ease: 'power1.inOut', duration: 0.46 }, 0)
        .fromTo(q('.sun-halo'), { opacity: 0.9 }, { opacity: 0.35, duration: 0.46 }, 0)
        .fromTo(q('.scene-key'), { filter: 'blur(9px)', opacity: 0.85, scale: 1.05 }, { filter: 'blur(0px)', opacity: 1, scale: 1, ease: 'power2.out', duration: 0.38 }, 0.04)
        .fromTo(q('.scene-key-glow'), { opacity: 0.9 }, { opacity: 0, duration: 0.4 }, 0.04)
        .fromTo(q('.scene-lead'), { y: 18 }, { y: 0, duration: 0.3 }, 0)
        // while the sun covers the whole screen, swap the backdrop to ink so no paper shows at the corners later
        .fromTo(q('.scene-stage'), { backgroundColor: '#FBFBF9' }, { backgroundColor: '#111113', duration: 0.04 }, 0.44)
        // .52 → .84: nightfall
        .fromTo(q('.night'), { yPercent: -108 }, { yPercent: 0, ease: 'power1.out', duration: 0.32 }, 0.52)
        .to(q('.scene-lead'), { filter: 'blur(14px)', opacity: 0, y: -26, scale: 0.95, duration: 0.2 }, 0.58)
        .to(q('.scene-key'), { yPercent: -62, duration: 0.24, ease: 'power2.inOut' }, 0.62)
        .to(q('.sun'), { opacity: 0, duration: 0.12 }, 0.8)
        // .82 → 1: the ask
        .fromTo(q('.scene-after > *'), { opacity: 0, y: 34, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', stagger: 0.04, duration: 0.12, ease: 'power2.out' }, 0.8);
    },
    { scope: root }
  );

  return (
    <section ref={root} className="scene" aria-label={`${lead} ${keyLine}`}>
      <div className="scene-stage">
        <div className="sun" aria-hidden="true">
          <div className="sun-halo" />
          <div className="sun-core" />
        </div>
        <div className="night" aria-hidden="true" />
        <div className="scene-grain" aria-hidden="true" />

        <div className="scene-copy">
          <h2 className="scene-line">
            <span className="scene-lead">{lead}</span>
            <span className="scene-key-wrap">
              <span className="scene-key-glow" aria-hidden="true">{keyLine}</span>
              <span className="scene-key">{keyLine}</span>
            </span>
          </h2>
          <div className="scene-after">
            <p className="lead">{text}</p>
            <div><Btn to={to}>{cta}</Btn></div>
          </div>
        </div>
      </div>
    </section>
  );
}
