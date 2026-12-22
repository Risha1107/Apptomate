/*
 * Lightly blurred geometric shapes behind the plain heroes. Each page gets its own set,
 * led by a shape no other page uses. `c`: e = ember, r = rose, k = ink.
 */
const SETS = {
  services: [
    { s: 'plus', c: 'e', w: 200, x: '12%', y: '14%', r: 12 },
    { s: 'square', c: 'r', w: 260, x: '30%', y: '46%', r: -14 },
    { s: 'circle', c: 'e', w: 120, x: '4%', y: '62%' },
    { s: 'pill', c: 'k', w: 300, h: 90, x: '38%', y: '10%', r: -8 },
  ],
  service: [
    { s: 'hexagon', c: 'e', w: 230, x: '10%', y: '16%', r: 8 },
    { s: 'ring', c: 'r', w: 240, x: '32%', y: '50%' },
    { s: 'circle', c: 'k', w: 110, x: '4%', y: '64%' },
    { s: 'pill', c: 'r', w: 260, h: 80, x: '36%', y: '8%', r: 20 },
  ],
  cases: [
    { s: 'triangle', c: 'e', w: 240, x: '14%', y: '10%', r: -10 },
    { s: 'diamond', c: 'r', w: 180, x: '34%', y: '52%' },
    { s: 'ring', c: 'e', w: 150, x: '4%', y: '58%' },
    { s: 'pill', c: 'k', w: 240, h: 70, x: '40%', y: '14%', r: -24 },
  ],
  blog: [
    { s: 'semi', c: 'e', w: 260, x: '10%', y: '18%', r: -18 },
    { s: 'arc', c: 'r', w: 200, x: '14%', y: '56%', r: 30 },
    { s: 'square', c: 'k', w: 110, x: '6%', y: '64%', r: 16 },
    { s: 'circle', c: 'r', w: 160, x: '40%', y: '8%' },
  ],
  solutions: [
    { s: 'blob', c: 'e', w: 260, x: '12%', y: '14%' },
    { s: 'diamond', c: 'k', w: 120, x: '36%', y: '58%' },
    { s: 'plus', c: 'r', w: 170, x: '4%', y: '60%', r: 22 },
    { s: 'ring', c: 'r', w: 170, x: '38%', y: '8%' },
  ],
  contact: [
    { s: 'arc', c: 'e', w: 250, x: '6%', y: '8%', r: -40 },
    { s: 'circle', c: 'r', w: 200, x: '2%', y: '56%' },
    { s: 'triangle', c: 'k', w: 120, x: '50%', y: '6%', r: 18 },
    { s: 'square', c: 'r', w: 140, x: '46%', y: '70%', r: 24 },
  ],
  careers: [
    { s: 'stair', c: 'e', w: 220, x: '4%', y: '10%' },
    { s: 'hexagon', c: 'r', w: 160, x: '6%', y: '58%', r: 14 },
    { s: 'plus', c: 'k', w: 110, x: '42%', y: '6%', r: -10 },
    { s: 'circle', c: 'r', w: 130, x: '44%', y: '74%' },
  ],
};

export function HeroShapes({ variant = 'services' }) {
  const set = SETS[variant] || SETS.services;
  return (
    <div className="vh-shapes" aria-hidden="true">
      {set.map((p, i) => (
        <i
          key={i}
          className={`shp shp--${p.s} shp--${p.c}`}
          style={{ width: p.w, height: p.h ?? (p.s === 'semi' ? p.w / 2 : p.w), right: p.x, top: p.y, '--rot': `${p.r || 0}deg`, animationDelay: `${i * -4}s` }}
        />
      ))}
    </div>
  );
}
