import { useCallback, useEffect, useRef, useState } from 'react';
import { RouterCtx } from './route.js';
import { BrandMark } from '../components/Brand.jsx';

// Hash router (works from file://). Between pages a white veil fades in and out (apptomate01).

const parse = () => {
  const h = decodeURI(window.location.hash.replace(/^#/, ''));
  const p = (h || '/').split('?')[0].replace(/\/+$/, '');
  return p || '/';
};
const reduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export function RouterProvider({ children, titleFor }) {
  const [path, setPath] = useState(parse);
  const [phase, setPhase] = useState('idle');
  const [label, setLabel] = useState('');
  const busy = useRef(false);

  const toTop = () => {
    window.__lenis?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
  };

  const go = useCallback(
    to => {
      if (to === parse()) {
        window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (busy.current) return;
      if (reduced()) {
        window.history.pushState(null, '', '#' + to);
        setPath(to);
        toTop();
        return;
      }
      busy.current = true;
      setLabel(titleFor ? titleFor(to) : '');
      setPhase('cover');
      window.setTimeout(() => {
        window.history.pushState(null, '', '#' + to);
        setPath(to);
        toTop();
        window.requestAnimationFrame(() =>
          window.requestAnimationFrame(() => {
            setPhase('reveal');
            window.setTimeout(() => {
              setPhase('idle');
              busy.current = false;
            }, 240);
          })
        );
      }, 200);
    },
    [titleFor]
  );

  useEffect(() => {
    const sync = () => {
      setPath(parse());
      toTop();
    };
    const onClick = e => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.('a[href^="#/"]');
      if (!a || a.target === '_blank') return;
      e.preventDefault();
      go(a.getAttribute('href').slice(1));
    };
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
      document.removeEventListener('click', onClick);
    };
  }, [go]);

  return (
    <RouterCtx.Provider value={{ path, go, phase }}>
      {children}
      <div className={`curtain ${phase === 'cover' ? 'is-cover' : ''} ${phase === 'reveal' ? 'is-reveal' : ''}`} aria-hidden="true">
        <div className="curtain-panel curtain-panel--a" />
        <div className="curtain-panel curtain-panel--b">
          <div className="curtain-label">
            <BrandMark />
            <span>{label}</span>
          </div>
        </div>
      </div>
    </RouterCtx.Provider>
  );
}

export function Link({ to, children, ...rest }) {
  return (
    <a href={'#' + to} {...rest}>
      {children}
    </a>
  );
}
