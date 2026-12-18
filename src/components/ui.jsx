import { ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { ICONS } from '../lib/icon-map.js';

export function Icon({ name, ...rest }) {
  const key = typeof name === 'string' ? name : name?.icon;
  const Cmp = ICONS[key];
  return Cmp ? <Cmp aria-hidden="true" className="ph" {...rest} /> : null;
}

/** A plain stroke icon in ink. Kept under its old name so every page keeps working. */
export function IconTile({ name }) {
  return (
    <span className="icon-tile">
      <Icon name={name} />
    </span>
  );
}

/** Black pill button (primary) or hairline pill (ghost). Internal routes use "#/...". */
// eslint-disable-next-line no-unused-vars
export function Btn({ to, href, children, variant = 'primary', size, magnet, className = '', ...rest }) {
  const cls = ['btn', variant !== 'primary' && `btn--${variant}`, size && `btn--${size}`, className].filter(Boolean).join(' ');
  const inner = (
    <>
      <span>{children}</span>
      <ArrowUpRight className="btn-ico" size={16} strokeWidth={2} aria-hidden="true" />
    </>
  );
  if (to) return <a href={'#' + to} className={cls} {...rest}>{inner}</a>;
  if (href) return <a href={href} className={cls} {...rest}>{inner}</a>;
  return <button className={cls} {...rest}>{inner}</button>;
}

export function TextLink({ to, href, children, accent, className = '' }) {
  return (
    <a href={to ? '#' + to : href} className={`link ${accent ? 'link--accent' : ''} ${className}`}>
      {children}
      <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
    </a>
  );
}

/** Section name. Rendered as a label beside the heading (see SectionHead), never as a kicker above it. */
export function Eyebrow({ children, className = '' }) {
  return <p className={`label ${className}`}>{children}</p>;
}

/** Plain heading: the text is set, not animated. */
// eslint-disable-next-line no-unused-vars
export function Heading({ text, tag = 'h2', className = 'h2', trigger, delay }) {
  const T = tag;
  return <T className={className}>{text}</T>;
}

/** Section head: section name in a left label column, title and intro on the right. */
export function SectionHead({ eyebrow, title, intro, variant = '', children }) {
  return (
    <div className={`sec-head ${variant ? 'sec-head--' + variant : ''} ${eyebrow ? '' : 'sec-head--solo'}`}>
      {eyebrow && <p className="label sec-label">{eyebrow}</p>}
      <div className="sec-head-main">
        <h2 className="h2">{title}</h2>
        {intro && <p className="lead">{intro}</p>}
        {children}
      </div>
    </div>
  );
}

/** Hairline card. Pass `to` (hash route) or `href` to render it as a link. */
export function Card({ as: Tag = 'div', to, href, className = '', children, ...rest }) {
  const T = to || href ? 'a' : Tag;
  const link = to ? { href: '#' + to } : href ? { href } : {};
  return (
    <T className={`card ${className}`} {...link} {...rest}>
      {children}
    </T>
  );
}

export function CardCta({ children }) {
  return (
    <span className="card-cta">
      {children}
      <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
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

/** Pause / play for anything that advances on its own (WCAG 2.2.2). Nothing auto-advances in this theme. */
export function AutoToggle({ on, onChange, what = 'auto-advance', className = '' }) {
  return (
    <button type="button" className={`auto-toggle ${className}`} onClick={() => onChange(!on)} aria-label={on ? `Pause ${what}` : `Play ${what}`}>
      {on ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
      <span aria-hidden="true">{on ? 'Pause' : 'Play'}</span>
    </button>
  );
}
