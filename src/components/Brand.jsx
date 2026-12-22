// Logo: "Loop a" from the Apptomate logo construction (logo 08). The first a of the name is built from the
// loop: the open ring is the bowl, the stem closes it, and the red node on top of the stem doubles as the
// dot of an i, so the letter quietly reads "ai". Ring and stem follow the text colour; the node is red.
export function LoopA({ className = 'loop-a', node = 'var(--ember)' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M15 6A10 10 0 1 0 25 16" stroke="currentColor" strokeWidth="5.2" strokeLinecap="round" />
      <path d="M25 11V27.4" stroke="currentColor" strokeWidth="5.2" strokeLinecap="round" />
      <circle cx="25" cy="3.6" r="3.4" fill={node} />
    </svg>
  );
}

// The mark on its own (page-change veil and other places that show only the symbol).
export function BrandMark({ className = 'brand-mark' }) {
  return <LoopA className={className} />;
}

export function Brand({ onClick }) {
  return (
    <a href="#/" className="brand" aria-label="Apptomate home" onClick={onClick}>
      <span className="brand-word" aria-hidden="true"><LoopA />pptomate</span>
    </a>
  );
}

// Data URL of the logo for components that take an image src (StaggeredMenu, on its white panel).
export const brandMarkUrl =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 132 32'%3E%3Cg transform='translate(0 6) scale(.62)'%3E%3Cpath d='M15 6A10 10 0 1 0 25 16' fill='none' stroke='%230B0B0C' stroke-width='5.2' stroke-linecap='round'/%3E%3Cpath d='M25 11V27.4' fill='none' stroke='%230B0B0C' stroke-width='5.2' stroke-linecap='round'/%3E%3Ccircle cx='25' cy='3.6' r='3.4' fill='%23FF173D'/%3E%3C/g%3E%3Ctext x='19.5' y='24' font-family='Geist Variable, Geist, sans-serif' font-weight='650' font-size='22' letter-spacing='-0.99' fill='%230B0B0C'%3Epptomate%3C/text%3E%3C/svg%3E";
