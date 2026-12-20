import { useRef } from 'react';
import { ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { ICONS } from '../lib/icon-map.js';
import Magnet from '../rb/Magnet/Magnet.jsx';
import SplitText from '../rb/SplitText/SplitText.jsx';

export function Icon({ name, ...rest }) {
  const key = typeof name === 'string' ? name : name?.icon;
  const Cmp = ICONS[key];
  return Cmp ? <Cmp aria-hidden="true" className="ph" {...rest} /> : null;
}

export function IconTile({ name }) {
  return (
    <span className="icon-tile">
      <Icon name={name} />
    </span>
  );
}

/** Primary/ghost pill button. Internal routes use "#/..." so the router curtain runs. */
export function Btn({ to, href, children, variant = 'primary', size, magnet = true, className = '', ...rest }) {
  const cls = ['btn', variant !== 'primary' && `btn--${variant}`, size && `btn--${size}`, className].filter(Boolean).join(' ');
  const inner = (
    <>
      <span>{children}</span>
      <span className="btn-ico">
        <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
      </span>
    </>
  );
  const el = to ? (
    <a href={'#' + to} className={cls} {...rest}>{inner}</a>
  ) : href ? (
    <a href={href} className={cls} {...rest}>{inner}</a>
  ) : (
    <button className={cls} {...rest}>{inner}</button>
  );
  if (!magnet) return el;
  return (
    <Magnet padding={60} magnetStrength={4} wrapperClassName="magnet-inline">
      {el}
    </Magnet>
  );
}

export function TextLink({ to, href, children, accent, className = '' }) {
  return (
    <a href={to ? '#' + to : href} className={`link ${accent ? 'link--accent' : ''} ${className}`}>
      {children}
      <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
    </a>
  );
}

export function Eyebrow({ children, className = '' }) {
  return <p className={`eyebrow ${className}`}>{children}</p>;
}

/** Heading that splits into words and rises from a mask when it reaches the viewport. */
export function Heading({ text, tag = 'h2', className = 'h2', trigger = 'view', delay = 40 }) {
  return (
    <SplitText
      text={text}
      tag={tag}
      className={className}
      splitType="words"
      effect="rise"
      mask
      delay={delay}
      duration={1.05}
      textAlign="inherit"
      trigger={trigger}
      threshold={0.15}
      rootMargin="-40px"
    />
  );
}

export function SectionHead({ eyebrow, title, intro, variant = '', children }) {
  return (
    <div className={`sec-head ${variant ? 'sec-head--' + variant : ''}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Heading text={title} />
      {intro && <p className="lead">{intro}</p>}
      {children}
    </div>
  );
}

/**
 * The one card used across the site. It has a lit top edge, and an ember border light and inner glow that
 * follow the pointer. It lifts on hover and adapts to light and dark sections through the section's --card-* variables.
 * Pass `to` (hash route) or `href` to render it as a link.
 */
export function Card({ as: Tag = 'div', to, href, className = '', children, ...rest }) {
  const ref = useRef(null);
  const move = e => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  const T = to || href ? 'a' : Tag;
  const link = to ? { href: '#' + to } : href ? { href } : {};
  return (
    <T ref={ref} className={`card ${className}`} onPointerMove={move} {...link} {...rest}>
      <span className="card-light" aria-hidden="true" />
      {children}
    </T>
  );
}

/** Card call-to-action line ("Learn More →") that animates with the card's hover. */
export function CardCta({ children }) {
  return (
    <span className="card-cta">
      {children}
      <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
    </span>
  );
}

export function Photo({ src, alt, w = 1400, className = '', eager = false }) {
  return (
    <div className={`photo ${className}`}>
      <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" width={w} />
    </div>
  );
}

/**
 * Pause / play for anything that advances on its own (WCAG 2.2.2).
 * Components also stop for good once the visitor picks an item themselves.
 */
export function AutoToggle({ on, onChange, what = 'auto-advance', className = '' }) {
  return (
    <button
      type="button"
      className={`auto-toggle ${className}`}
      onClick={() => onChange(!on)}
      aria-label={on ? `Pause ${what}` : `Play ${what}`}
    >
      {on ? <Pause size={13} strokeWidth={2.4} aria-hidden="true" /> : <Play size={13} strokeWidth={2.4} aria-hidden="true" />}
      <span aria-hidden="true">{on ? 'Pause' : 'Play'}</span>
    </button>
  );
}
