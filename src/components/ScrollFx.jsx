import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRoute } from '../lib/route.js';

gsap.registerPlugin(ScrollTrigger);

/*
 * Site-wide scroll motion for apptomate01 (light theme).
 * - progress: a thin red line at the very top tracks how far down the page you are
 * - reveal: anything marked data-reveal fades up once when it enters the screen (data-reveal="load" on arrival)
 * - hero: the text eases up and out as the hero leaves; the brand orbit turns with the scroll
 * - photo unmask: photos open from a horizontal slit and settle from a slight zoom, with a red scan line
 * All scrubbed or one-shot, and skipped when reduced motion is on.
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
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ctx;
    let io;
    const id = window.setTimeout(() => {
      const items = [...document.querySelectorAll('[data-reveal]')];
      if (reduced) return;
      io = new IntersectionObserver(es => {
        es.forEach(e => {
          if (!e.isIntersecting) return;
          e.target.classList.remove('is-pending');
          io.unobserve(e.target);
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      // only elements this pass has seen are hidden until they arrive, so late-mounting content never stays invisible
      items.forEach(el => {
        if (el.dataset.reveal === 'load' || el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
        el.classList.add('is-pending');
        io.observe(el);
      });

      ctx = gsap.context(() => {
        const hero = document.querySelector('main .vh');
        if (hero) {
          const st = { trigger: hero, start: 'top top', end: 'bottom top', scrub: true };
          const text = hero.querySelector('.vh-text');
          if (text) gsap.to(text, { y: -60, opacity: 0.2, ease: 'none', scrollTrigger: st });
          const spin = hero.querySelector('.orbit-spin');
          if (spin) gsap.to(spin, { rotate: 120, svgOrigin: '200 200', ease: 'none', scrollTrigger: { ...st } });
          const ph = hero.querySelector('.vh-photo img');
          if (ph) gsap.to(ph, { scale: 1.1, yPercent: 6, ease: 'none', scrollTrigger: { ...st } });
        }

        gsap.utils.toArray('main .photo').forEach(el => {
          if (el.closest('.vh')) return;
          el.classList.add('fx-unmask');
          const img = el.querySelector('img');
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 92%', end: 'top 50%', scrub: 0.6 } });
          tl.fromTo(el, { clipPath: 'inset(40% 0% 40% 0% round 20px)' }, { clipPath: 'inset(0% 0% 0% 0% round 20px)', ease: 'power2.out' }, 0);
          if (img) tl.fromTo(img, { scale: 1.16 }, { scale: 1, ease: 'power2.out' }, 0);
          tl.fromTo(el, { '--scan': '0%' }, { '--scan': '100%', ease: 'none' }, 0);
          tl.fromTo(el, { '--scan-done': 0 }, { '--scan-done': 1, duration: 0.12, ease: 'none' }, 0.4);
        });
      });
      ScrollTrigger.refresh();
    }, 250);
    return () => {
      window.clearTimeout(id);
      io?.disconnect();
      document.querySelectorAll('.is-pending').forEach(el => el.classList.remove('is-pending'));
      ctx?.revert();
    };
  }, [path]);

  return <div className="scroll-progress" aria-hidden="true"><i /></div>;
}
