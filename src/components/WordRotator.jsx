import { useEffect, useState } from 'react';

/**
 * Cycles through words in place: the current word slides up and out while the next rises in, and a red
 * underline sweeps under each new word. All words share one grid cell, so the line keeps a steady size.
 * Screen readers get the full list once; reduced motion shows the first word only.
 */
export function WordRotator({ words, interval = 2400, label }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = window.setInterval(() => setI(n => (n + 1) % words.length), interval);
    return () => window.clearInterval(id);
  }, [words.length, interval]);
  return (
    <span className="wr">
      <span className="sr-only">{label}</span>
      <span className="wr-track" aria-hidden="true">
        {words.map((w, k) => {
          const state = k === i ? 'is-on' : k === (i - 1 + words.length) % words.length ? 'is-out' : '';
          return <span key={w} className={`wr-word ${state}`}>{w}</span>;
        })}
      </span>
    </span>
  );
}
