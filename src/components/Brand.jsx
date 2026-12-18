// Rebrand mark: an open loop (the automated cycle) closing on a node.
export function BrandMark({ className = 'brand-mark', color = 'currentColor' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 5.5A10.5 10.5 0 1 0 26.5 16" stroke={color} strokeWidth="3.6" strokeLinecap="round" />
      <circle cx="24.6" cy="7.4" r="2.9" fill="var(--accent)" />
    </svg>
  );
}

export function Brand({ onClick }) {
  return (
    <a href="#/" className="brand" aria-label="Apptomate home" onClick={onClick}>
      <BrandMark />
      <span className="brand-word">apptomate</span>
    </a>
  );
}
