import { useCallback, useEffect, useState } from 'react';
import { RouterCtx } from './route.js';

// Hash router (works from file://). Pages switch instantly: no transition curtain in this theme.

const parse = () => {
  const h = decodeURI(window.location.hash.replace(/^#/, ''));
  const p = (h || '/').split('?')[0].replace(/\/+$/, '');
  return p || '/';
};

// eslint-disable-next-line no-unused-vars
export function RouterProvider({ children, titleFor }) {
  const [path, setPath] = useState(parse);

  const go = useCallback(to => {
    if (to === parse()) {
      window.scrollTo({ top: 0 });
      return;
    }
    window.history.pushState(null, '', '#' + to);
    setPath(to);
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const sync = () => {
      setPath(parse());
      window.scrollTo(0, 0);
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

  return <RouterCtx.Provider value={{ path, go, phase: 'idle' }}>{children}</RouterCtx.Provider>;
}

export function Link({ to, children, ...rest }) {
  return (
    <a href={'#' + to} {...rest}>
      {children}
    </a>
  );
}
