import { useEffect, useRef, useState } from 'react';
import { CodeScene } from './CodeScene.jsx';

const SHOT_MS = 6000;

/**
 * Full-bleed hero montage: one clip per industry, crossfading every few seconds, with a small caption.
 * Only the current and next clips load, so the page doesn't fetch every video up front.
 * Reduced motion: the first clip's poster stays as a still.
 */
export function HeroReel({ clips, poster }) {
  const [i, setI] = useState(0);
  const refs = useRef([]);
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (reduce) return undefined;
    const cur = refs.current[i];
    const next = refs.current[(i + 1) % clips.length];
    if (cur) { cur.currentTime = clips[i].start || 0; cur.play().catch(() => {}); }
    if (next && next.preload !== 'auto') { next.preload = 'auto'; next.load(); }
    const t = setTimeout(() => setI(n => (n + 1) % clips.length), SHOT_MS);
    const prev = refs.current[(i - 1 + clips.length) % clips.length];
    const p = setTimeout(() => prev && prev !== cur && prev.pause(), 1400);
    return () => { clearTimeout(t); clearTimeout(p); };
  }, [i, clips, reduce]);

  return (
    <div className="vh-video vh-reel" aria-hidden="true">
      {clips.map((c, n) => c.scene === 'code' ? (
        <CodeScene key="code" active={n === i} />
      ) : (
        <video
          key={c.src}
          ref={el => { refs.current[n] = el; }}
          className={n === i ? 'is-on' : ''}
          src={c.src}
          poster={n === 0 ? poster : undefined}
          muted
          loop
          playsInline
          preload={n === 0 || (n === 1 && clips[0].scene) ? 'auto' : 'none'}
          style={c.position ? { objectPosition: c.position } : undefined}
        />
      ))}
      <div className="vh-reel-cap">
        {clips.map((c, n) => (
          <span key={c.label} className={n === i ? 'is-on' : ''}>{c.label}</span>
        ))}
      </div>
    </div>
  );
}
