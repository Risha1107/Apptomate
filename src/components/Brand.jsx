// Logo: "Loop o" from the Apptomate logo construction (logo 08). The o of apptomate is the loop and node:
// an open loop (the automated cycle) closing on a red node, set inside the word. The loop follows the
// text colour; the node is red.
export function LoopO({ className = 'loop-o', node = 'var(--ember)' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 5.5A10.5 10.5 0 1 0 26.5 16" stroke="currentColor" strokeWidth="5.2" strokeLinecap="round" />
      <circle cx="24.6" cy="7.4" r="4.2" fill={node} />
    </svg>
  );
}

// The loop and node on its own (page-change veil and other places that show only the symbol).
export function BrandMark({ className = 'brand-mark' }) {
  return <LoopO className={className} />;
}

export function Brand({ onClick }) {
  return (
    <a href="#/" className="brand" aria-label="Apptomate home" onClick={onClick}>
      <span className="brand-word" aria-hidden="true">appt<LoopO />mate</span>
    </a>
  );
}

// Data URL of the logo for components that take an image src (StaggeredMenu, on its white panel).
export const brandMarkUrl =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 132 32'%3E%3Ctext font-family='Geist Variable, Geist, sans-serif' font-weight='650' font-size='22' letter-spacing='-0.99' fill='%230B0B0C'%3E%3Ctspan x='0' y='24'%3Eappt%3C/tspan%3E%3Ctspan x='64' y='24'%3Emate%3C/tspan%3E%3C/text%3E%3Cg transform='translate(45.5 9.4) scale(.55)'%3E%3Cpath d='M16 5.5A10.5 10.5 0 1 0 26.5 16' fill='none' stroke='%230B0B0C' stroke-width='5.2' stroke-linecap='round'/%3E%3Ccircle cx='24.6' cy='7.4' r='4.2' fill='%23FF173D'/%3E%3C/g%3E%3C/svg%3E";
