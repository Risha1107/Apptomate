import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRoute } from '../lib/route.js';

gsap.registerPlugin(ScrollTrigger);

/*
 * Site-wide scroll motion for the apptomate01 design.
 * - progress: a thin red line under the header tracks how far down the page you are
 * - hero depth exit: as the hero scrolls away its text lifts and fades and the background slowly zooms
 * - photo unmask: photos open from a horizontal slit and settle from a slight zoom, with a red scan line
 * - section drift: each section heading glides a little slower than the page for depth
 * Everything is scrubbed to the scroll position and is skipped when reduced motion is on.
 */
export function ScrollFx() {
  const { path } = useRoute();

  useEffect(() => {
    const bar = document.querySelector('.scroll-progress i');
    if (!bar) return undefined;
    const set = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    set();
    window.addEventListener('scroll', set, { passive: true });
    window.addEventListener('resize', set);
    return () => {
      window.removeEventListener('scroll', set);
      window.removeEventListener('resize', set);
    };
  }, [path]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let ctx;
    // wait for the routed page to mount and lay out
    const id = window.setTimeout(() => {
      ctx = gsap.context(() => {
        const hero = document.querySelector('main .hero');
        if (hero) {
          const body = hero.querySelector('.hero-body');
          const bg = hero.querySelector('.hero-fx, .hero-photo');
          const st = { trigger: hero, start: 'top top', end: 'bottom top', scrub: true };
          if (body) gsap.to(body, { yPercent: -18, opacity: 0, ease: 'none', scrollTrigger: st });
          if (bg) gsap.to(bg, { scale: 1.12, ease: 'none', scrollTrigger: { ...st } });
        }

        gsap.utils.toArray('main .photo').forEach(el => {
          if (el.closest('.hero')) return;
          el.classList.add('fx-unmask');
          const img = el.querySelector('img');
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 92%', end: 'top 45%', scrub: 0.6 } });
          tl.fromTo(el, { clipPath: 'inset(46% 0% 46% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.out' }, 0);
          if (img) tl.fromTo(img, { scale: 1.18 }, { scale: 1, ease: 'power2.out' }, 0);
          tl.fromTo(el, { '--scan': '0%' }, { '--scan': '100%', ease: 'none' }, 0);
          tl.fromTo(el, { '--scan-done': 0 }, { '--scan-done': 1, duration: 0.12, ease: 'none' }, 0.4);
        });

        gsap.utils.toArray('main .sec-head').forEach(el => {
          gsap.fromTo(el, { y: 60 }, { y: -20, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
        });

        const words = gsap.utils.toArray('.foot-head .fw');
        if (words.length) {
          gsap.fromTo(words, { opacity: 0.12, yPercent: 40 }, {
            opacity: 1, yPercent: 0, stagger: 0.08, ease: 'power2.out',
            scrollTrigger: { trigger: '.foot-head', start: 'top 85%', end: 'top 35%', scrub: 0.5 },
          });
        }
      });
      ScrollTrigger.refresh();
    }, 350);
    return () => {
      window.clearTimeout(id);
      ctx?.revert();
    };
  }, [path]);

  return <div className="scroll-progress" aria-hidden="true"><i /></div>;
}
