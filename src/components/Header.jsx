import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { C } from '../lib/content.js';
import { useRoute } from '../lib/route.js';
import { Brand, brandMarkUrl } from './Brand.jsx';
import { Btn, TextLink } from './ui.jsx';
import StaggeredMenu from '../rb/StaggeredMenu/StaggeredMenu.jsx';

// Footer links of each mega panel, as written on the original site.
const PANEL_LINK = {
  Services: { to: '/contact', label: "Need help choosing a service? Let's talk" },
  Industries: { to: '/industries', label: 'View All Industries' },
  Insights: { to: '/insights', label: 'Browse All Insights' },
};

export function Header() {
  const { path } = useRoute();
  const [open, setOpen] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);
  const closeT = useRef(0);
  const triggers = useRef({});
  const focusIn = useRef(false);

  // Close any open dropdown when the page changes (adjust state during render, not in an effect).
  const [shownPath, setShownPath] = useState(path);
  if (shownPath !== path) {
    setShownPath(path);
    setOpen(null);
    setHidden(false); // a new page starts with the bar visible
  }

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      // The bar is sticky, except on pages that mark a cutoff section (Home: Case Studies):
      // once that section's bottom has scrolled above the bar, the bar hides and stays hidden below it.
      const cut = document.querySelector('[data-nav-cutoff]');
      setHidden(!!cut && cut.getBoundingClientRect().bottom < 80);
      last.current = y;
    };
    // Escape closes the mega panel and hands focus back to the button that opened it
    const onKey = e => {
      if (e.key !== 'Escape') return;
      setOpen(o => {
        if (o && document.getElementById('mega-panel')?.contains(document.activeElement)) triggers.current[o]?.focus();
        return null;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const enter = label => {
    window.clearTimeout(closeT.current);
    setOpen(label);
  };
  const leave = () => {
    closeT.current = window.setTimeout(() => setOpen(null), 160);
  };
  // Opened by click or keyboard: move focus to the panel's first link so Tab walks the panel, not the rest of the nav.
  useEffect(() => {
    if (!open || !focusIn.current) return undefined;
    focusIn.current = false;
    const t = window.setTimeout(() => document.querySelector('#mega-panel .mega-link')?.focus({ preventScroll: true }), 60);
    return () => window.clearTimeout(t);
  }, [open]);
  // Sliding highlight behind the tabs: one pill glides to the hovered tab (or the open one).
  const navRef = useRef(null);
  const [pill, setPill] = useState({ x: 0, w: 0, on: false, snap: false });
  const pillTo = el => {
    if (!el || !navRef.current) return;
    const n = navRef.current.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    // Appearing from hidden: jump to the tab without gliding, then glide on later moves.
    setPill(p => ({ x: r.left - n.left, w: r.width, on: true, snap: !p.on }));
  };
  useEffect(() => {
    if (!pill.snap) return undefined;
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setPill(p => ({ ...p, snap: false }))));
    return () => cancelAnimationFrame(id);
  }, [pill.snap]);
  const pillRest = () => {
    const openBtn = open && triggers.current[open];
    if (openBtn) pillTo(openBtn);
    else setPill(p => ({ ...p, on: false }));
  };
  const isActive = p => (p === '/' ? path === '/' : path === p || path.startsWith(p + '/'));

  // Panel transition (after ramp.com): moving between menus slides the new content in from the side
  // you moved toward while the previous one slides out; the panel eases to the new height.
  const order = C.nav.filter(n => n.children).map(n => n.label);
  const [shown, setShown] = useState({ cur: null, prev: null, dir: 0, last: null });
  if (shown.cur !== open) {
    const switching = shown.cur && open;
    setShown({
      cur: open,
      prev: switching ? shown.cur : null,
      dir: switching ? Math.sign(order.indexOf(open) - order.indexOf(shown.cur)) : 0,
      last: open || shown.cur || shown.last,
    });
  }
  useEffect(() => {
    if (!shown.prev) return undefined;
    const tm = window.setTimeout(() => setShown(s => ({ ...s, prev: null })), 480);
    return () => window.clearTimeout(tm);
  }, [shown.prev, shown.cur]);
  const stageRef = useRef(null);
  const [stageH, setStageH] = useState(null);
  useEffect(() => {
    const el = stageRef.current?.querySelector('.mega-inner:not(.mega-out)');
    if (!el) return undefined;
    const ro = new ResizeObserver(() => setStageH(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [shown.last]);
  const current = C.nav.find(n => n.label === shown.last);
  const leaving = C.nav.find(n => n.label === shown.prev);
  const panel = (n, extra = {}) => (
    <div className={`wrap mega-inner ${extra.out ? 'mega-out' : ''}`} key={n.label + (extra.out ? '-out' : '')} data-dir={shown.dir} aria-hidden={extra.out || undefined}>
      <div className="mega-side">
        <p className="h3">{n.label}</p>
        {PANEL_LINK[n.label] && (
          <TextLink to={PANEL_LINK[n.label].to} accent>
            {PANEL_LINK[n.label].label}
          </TextLink>
        )}
      </div>
      <div className={`mega-grid ${n.columns === 3 ? 'mega-grid--3' : ''}`}>
        {n.children.filter(c => !(PANEL_LINK[n.label]?.to === c.path)).map((c, i) =>
          c.description ? (
            <a key={c.label + c.path} href={'#' + c.path} className="mega-link" style={{ '--i': i }} tabIndex={extra.out ? -1 : undefined}>
              <span className="mega-text">
                <b>{c.label}</b>
                <span className="mega-desc">{c.description}</span>
              </span>
            </a>
          ) : (
            <a key={c.label + c.path} href={'#' + c.path} className="mega-link mega-link--plain" style={{ '--i': i }} tabIndex={extra.out ? -1 : undefined}>
              {c.label}
            </a>
          )
        )}
      </div>
    </div>
  );

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${hidden && !open ? 'is-hidden' : ''} ${open ? 'is-open' : ''}`}>
        <div className="wrap">
          <Brand />
          <nav className="nav-main" aria-label="Main" ref={navRef} onMouseLeave={pillRest}>
            <span className={`nav-pill ${pill.on ? 'is-on' : ''} ${pill.snap ? 'is-snap' : ''}`} style={{ '--px': `${pill.x}px`, '--pw': `${pill.w}px` }} aria-hidden="true" />
            {C.nav.map(n =>
              n.children ? (
                <div key={n.label} className={`nav-item ${open === n.label ? 'is-open' : ''}`} onMouseEnter={() => enter(n.label)} onMouseLeave={leave}>
                  <button
                    ref={el => { triggers.current[n.label] = el; }}
                    className={`nav-link ${isActive(n.path) ? 'is-active' : ''}`}
                    onMouseEnter={e => pillTo(e.currentTarget)}
                    onFocus={e => pillTo(e.currentTarget)}
                    aria-expanded={open === n.label}
                    aria-controls="mega-panel"
                    onClick={() => {
                      focusIn.current = open !== n.label;
                      setOpen(open === n.label ? null : n.label);
                    }}
                  >
                    {n.label}
                    <ChevronDown aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <a key={n.label} href={'#' + n.path} className={`nav-link ${isActive(n.path) ? 'is-active' : ''}`} onMouseEnter={e => pillTo(e.currentTarget)} onFocus={e => pillTo(e.currentTarget)}>
                  {n.label}
                </a>
              )
            )}
          </nav>
          <div className="nav-cta">
            <Btn to="/contact" size="sm">Contact Us</Btn>
          </div>
        </div>
      </header>

      <div
        id="mega-panel"
        className={`mega ${open ? 'is-open' : ''} ${scrolled ? 'mega--float' : ''}`}
        inert={!open}
        onMouseEnter={() => enter(open)}
        onMouseLeave={leave}
        onBlur={e => {
          // tabbing out of the panel closes it and continues from the trigger's place in the nav
          if (!e.currentTarget.contains(e.relatedTarget) && !Object.values(triggers.current).includes(e.relatedTarget)) {
            const t = triggers.current[open];
            setOpen(null);
            if (e.relatedTarget && !e.relatedTarget.closest('.site-header')) t?.focus();
          }
        }}
      >
        <div className="mega-stage" ref={stageRef} style={stageH ? { height: stageH } : undefined}>
          {leaving && panel(leaving, { out: true })}
          {current && panel(current)}
        </div>
      </div>
      <div className={`mega-scrim ${open ? 'is-open' : ''}`} onClick={() => setOpen(null)} />

      <div className="mobile-menu">
        <StaggeredMenu
          key={path}
          isFixed
          position="right"
          colors={['#1A1A1D', '#FF173D']}
          accentColor="#FF173D"
          menuButtonColor="#F8F4F4"
          openMenuButtonColor="#F8F4F4"
          changeMenuColorOnOpen={false}
          logoUrl={brandMarkUrl}
          displaySocials={false}
          items={[
            ...C.nav.map(n => ({ label: n.label, link: '#' + n.path, ariaLabel: n.label })),
            { label: 'Careers', link: '#/careers', ariaLabel: 'Careers' },
            { label: 'Contact Us', link: '#/contact', ariaLabel: 'Contact Us' },
          ]}
          subLists={['Services', 'Industries'].map(label => {
            const n = C.nav.find(x => x.label === label);
            return { title: label, items: n.children.filter(c => c.path !== n.path).map(c => ({ label: c.label, link: '#' + c.path })) };
          })}
        />
      </div>
    </>
  );
}
