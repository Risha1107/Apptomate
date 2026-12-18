// Rebrand mark: an open loop (the automated cycle) closing on a node.
export function BrandMark({ className = 'brand-mark', color = 'var(--ember)' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 5.5A10.5 10.5 0 1 0 26.5 16" stroke={color} strokeWidth="3.6" strokeLinecap="round" />
      <circle cx="24.6" cy="7.4" r="2.9" fill={color} />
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

// Data URL of the mark for components that take an image src (StaggeredMenu).
export const brandMarkUrl =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 150 32'%3E%3Cpath d='M16 5.5A10.5 10.5 0 1 0 26.5 16' fill='none' stroke='%23FF5B1F' stroke-width='3.6' stroke-linecap='round'/%3E%3Ccircle cx='24.6' cy='7.4' r='2.9' fill='%23FF5B1F'/%3E%3Ctext x='38' y='23' font-family='Archivo Variable, Archivo, sans-serif' font-weight='650' font-size='21' letter-spacing='-0.9' fill='%23F3F1EC'%3Eapptomate%3C/text%3E%3C/svg%3E";
