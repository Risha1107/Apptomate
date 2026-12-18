import { useEffect, useRef } from 'react';

/*
 * A word drawn as a field of small squares that assemble from scattered positions,
 * shy away from the pointer, and scatter in a shockwave on click before snapping back.
 * An amber band sweeps across now and then so the settled state still breathes.
 * `host` receives pointer input and holds the canvas; `stage` is the box the word fills.
 */
const FONT = '"Archivo Variable", Archivo, system-ui, sans-serif';
const GROUPS = ['rgba(243,241,236,0.30)', 'rgba(243,241,236,0.88)', '#F2C230', 'rgba(233,217,166,0.95)'];

export default function ParticleText({ text = '404', host, stage }) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, el = host.current, box = stage.current;
    const ctx = cv.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, dpr = 1, P = [], size = 3, raf = 0, running = false, inView = false, alive = true, built = false;
    let t0 = performance.now();
    const ptr = { x: -9999, y: -9999, on: false };
    const waves = [];

    function sample() {
      const hb = el.getBoundingClientRect(), sb = box.getBoundingClientRect();
      const ox = sb.left - hb.left, oy = sb.top - hb.top, sw = Math.max(40, sb.width), sh = Math.max(40, sb.height);
      const off = document.createElement('canvas');
      const o = off.getContext('2d', { willReadFrequently: true });
      const setFont = fs => { o.font = `800 ${fs}px ${FONT}`; if ('fontStretch' in o) o.fontStretch = 'expanded'; };
      setFont(100);
      const m100 = o.measureText(text);
      const h100 = m100.actualBoundingBoxAscent + m100.actualBoundingBoxDescent;
      const w100 = m100.actualBoundingBoxLeft + m100.actualBoundingBoxRight;
      const fs = Math.min((sw / w100) * 100, (sh / h100) * 100);
      off.width = Math.ceil(sw); off.height = Math.ceil(sh);
      setFont(fs);
      const m = o.measureText(text);
      const asc = m.actualBoundingBoxAscent, desc = m.actualBoundingBoxDescent;
      o.fillStyle = '#fff';
      o.textBaseline = 'alphabetic';
      o.fillText(text, m.actualBoundingBoxLeft, (sh - (asc + desc)) / 2 + asc);
      const step = Math.round(Math.min(10, Math.max(5, fs / 78)));
      const data = o.getImageData(0, 0, off.width, off.height).data;
      const pts = [];
      for (let y = Math.floor(step / 2); y < off.height; y += step) {
        for (let x = Math.floor(step / 2); x < off.width; x += step) {
          if (data[(y * off.width + x) * 4 + 3] > 140) pts.push(ox + x, oy + y);
        }
      }
      size = Math.max(2, step * 0.46);
      return pts;
    }

    function build() {
      const r = el.getBoundingClientRect();
      W = r.width; H = r.height;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const pts = sample();
      let minX = Infinity, maxX = -Infinity;
      for (let i = 0; i < pts.length; i += 2) { minX = Math.min(minX, pts[i]); maxX = Math.max(maxX, pts[i]); }
      const span = Math.max(1, maxX - minX);
      const fresh = !built && !still;
      P = [];
      for (let i = 0; i < pts.length; i += 2) {
        const tx = pts[i], ty = pts[i + 1], roll = Math.random();
        P.push({
          tx, ty,
          x: fresh ? Math.random() * W : tx,
          y: fresh ? H * (0.15 + Math.random() * 0.95) : ty,
          vx: 0, vy: 0,
          g: roll < 0.07 ? 2 : roll < 0.29 ? 1 : 0,
          d: fresh ? ((tx - minX) / span) * 0.7 + Math.random() * 0.35 : 0,
          ph: Math.random() * 6.283,
        });
      }
      if (fresh) t0 = performance.now();
      built = true;
      if (!running) draw(performance.now());
    }

    function draw(now) {
      const age = (now - t0) / 1000;
      const sweep = ((now / 1000) % 7) / 7 * (W + 600) - 300;
      const R = Math.min(170, W * 0.14), R2 = R * R;
      const buckets = [[], [], [], []];
      for (let i = 0; i < P.length; i++) {
        const p = P[i];
        if (!still) {
          const live = age - p.d;
          if (live > 0) {
            const k = live < 1.2 ? 0.012 + 0.05 * (live / 1.2) : 0.062;
            const jx = Math.sin(now * 0.0011 + p.ph) * 0.7, jy = Math.cos(now * 0.0009 + p.ph) * 0.7;
            let ax = (p.tx + jx - p.x) * k, ay = (p.ty + jy - p.y) * k;
            if (ptr.on) {
              const dx = p.x - ptr.x, dy = p.y - ptr.y, d2 = dx * dx + dy * dy;
              if (d2 < R2) {
                const d = Math.sqrt(d2) || 1, f = (1 - d / R) * (1 - d / R) * 7;
                ax += (dx / d) * f; ay += (dy / d) * f;
              }
            }
            p.vx = (p.vx + ax) * 0.84; p.vy = (p.vy + ay) * 0.84;
            p.x += p.vx; p.y += p.vy;
          }
        }
        const inBand = !still && Math.abs(p.tx + p.ty * 0.4 - sweep) < 26;
        buckets[inBand && p.g === 0 ? 3 : p.g].push(p);
      }
      ctx.clearRect(0, 0, W, H);
      const s = size, hs = s / 2;
      for (let g = 0; g < 4; g++) {
        const list = buckets[g];
        if (!list.length) continue;
        ctx.fillStyle = GROUPS[g];
        ctx.beginPath();
        for (let i = 0; i < list.length; i++) ctx.rect(list[i].x - hs, list[i].y - hs, s, s);
        ctx.fill();
      }
      for (let i = waves.length - 1; i >= 0; i--) {
        const w = waves[i], a = (now - w.t) / 700;
        if (a >= 1) { waves.splice(i, 1); continue; }
        ctx.strokeStyle = `rgba(242,194,48,${0.55 * (1 - a)})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(w.x, w.y, 20 + a * 260, 0, 6.283);
        ctx.stroke();
      }
    }

    const loop = now => { draw(now); raf = requestAnimationFrame(loop); };
    const start = () => { if (running || still) return; running = true; raf = requestAnimationFrame(loop); };
    const stop = () => { running = false; cancelAnimationFrame(raf); };

    const local = e => { const r = el.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const move = e => { [ptr.x, ptr.y] = local(e); ptr.on = e.pointerType !== 'touch' || e.buttons > 0; };
    const leave = () => { ptr.on = false; ptr.x = ptr.y = -9999; };
    const down = e => {
      if (still || e.target.closest('a, button')) return;
      const [x, y] = local(e);
      for (let i = 0; i < P.length; i++) {
        const p = P[i], dx = p.x - x, dy = p.y - y, d = Math.sqrt(dx * dx + dy * dy) || 1;
        const f = 34 * Math.exp(-d / 240);
        p.vx += (dx / d) * f; p.vy += (dy / d) * f;
      }
      waves.push({ x, y, t: performance.now() });
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    el.addEventListener('pointerdown', down);

    let rt = 0;
    const ro = new ResizeObserver(() => {
      const r = el.getBoundingClientRect();
      if (Math.abs(r.width - W) < 2 && Math.abs(r.height - H) < 2) return; // first callback, or no real change
      clearTimeout(rt); rt = setTimeout(() => alive && build(), 120);
    });
    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (inView && !document.hidden) start(); else stop(); });
    const vis = () => (document.hidden ? stop() : inView && start());
    document.addEventListener('visibilitychange', vis);

    // Sample only once the display face is ready, or the digits come out in the fallback font.
    const ready = document.fonts?.load ? document.fonts.load(`800 100px ${FONT}`).catch(() => null) : Promise.resolve();
    ready.then(() => {
      if (!alive) return;
      build();
      ro.observe(el);
      io.observe(el);
    });

    return () => {
      alive = false; stop(); clearTimeout(rt); ro.disconnect(); io.disconnect();
      document.removeEventListener('visibilitychange', vis);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      el.removeEventListener('pointerdown', down);
    };
  }, [text, host, stage]);
  return <canvas ref={ref} className="ptext-canvas" aria-hidden="true" />;
}
