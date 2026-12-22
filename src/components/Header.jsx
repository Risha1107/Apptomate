import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { C } from '../lib/content.js';
import { useRoute } from '../lib/route.js';
import { Brand, brandMarkUrl } from './Brand.jsx';
import { Btn, IconTile, TextLink } from './ui.jsx';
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
  const isActive = p => (p === '/' ? path === '/' : path === p || path.startsWith(p + '/'));
  const current = C.nav.find(n => n.label === open);

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${hidden && !open ? 'is-hidden' : ''} ${open ? 'is-open' : ''}`}>
        <div className="wrap">
          <Brand />
          <nav className="nav-main" aria-label="Main">
            {C.nav.map(n =>
              n.children ? (
                <div key={n.label} className={`nav-item ${open === n.label ? 'is-open' : ''}`} onMouseEnter={() => enter(n.label)} onMouseLeave={leave}>
                  <button
                    ref={el => { triggers.current[n.label] = el; }}
                    className={`nav-link ${isActive(n.path) ? 'is-active' : ''}`}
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
                <a key={n.label} href={'#' + n.path} className={`nav-link ${isActive(n.path) ? 'is-active' : ''}`}>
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
        {current && (
          <div className="wrap mega-inner" key={current.label}>
            <div className="mega-side">
              <p className="h3">{current.label}</p>
              {PANEL_LINK[current.label] && (
                <TextLink to={PANEL_LINK[current.label].to} accent>
                  {PANEL_LINK[current.label].label}
                </TextLink>
              )}
            </div>
            <div className={`mega-grid ${current.columns === 3 ? 'mega-grid--3' : ''}`}>
              {current.children.filter(c => !(PANEL_LINK[current.label]?.to === c.path)).map((c, i) =>
                c.description ? (
                  <a key={c.label + c.path} href={'#' + c.path} className="mega-link" style={{ '--i': i }}>
                    <IconTile name={c.icon} />
                    <span className="mega-text">
                      <b>{c.label}</b>
                      <span className="mega-desc">{c.description}</span>
                    </span>
                  </a>
                ) : (
                  <a key={c.label + c.path} href={'#' + c.path} className="mega-link mega-link--plain" style={{ '--i': i }}>
                    {c.label}
                  </a>
                )
              )}
            </div>
          </div>
        )}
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
