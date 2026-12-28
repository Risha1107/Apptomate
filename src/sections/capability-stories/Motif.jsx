// Line-art backgrounds for the capability cards, one per capability.
const R = '#FF173D';
const W = 'rgba(255,255,255,.16)';

function Digital() {
  // Stacked app screens with component blocks: building digital products.
  return (
    <g fill="none" strokeWidth="1.5">
      {[0, 1, 2].map(i => (
        <g key={i} transform={`translate(${150 - i * 44} ${150 + i * 64})`} stroke={i === 2 ? R : W}>
          <rect width="300" height="200" rx="14" fill={i === 2 ? 'rgba(255,23,61,.06)' : 'none'} />
          <line x1="0" y1="30" x2="300" y2="30" />
          <circle cx="18" cy="15" r="4" /><circle cx="34" cy="15" r="4" /><circle cx="50" cy="15" r="4" />
          {i === 2 && <>
            <rect x="20" y="50" width="120" height="60" rx="8" />
            <rect x="156" y="50" width="124" height="26" rx="6" /><rect x="156" y="84" width="88" height="26" rx="6" />
            <rect x="20" y="126" width="260" height="10" rx="5" /><rect x="20" y="148" width="190" height="10" rx="5" />
            <path d="M240 168 l-14 12 l14 12 M266 168 l14 12 l-14 12" />
          </>}
        </g>
      ))}
    </g>
  );
}

function AI() {
  // A small neural network: layers of nodes joined by thin lines, one path lit in red.
  const cols = [[140, 260, 380, 500], [200, 320, 440], [140, 260, 380, 500], [320]];
  const x = [90, 200, 310, 420];
  const lines = [];
  cols.slice(0, -1).forEach((col, c) => col.forEach(y1 => cols[c + 1].forEach(y2 => lines.push([x[c], y1, x[c + 1], y2]))));
  const lit = [[90, 260, 200, 320], [200, 320, 310, 380], [310, 380, 420, 320]];
  return (
    <g fill="none" strokeWidth="1.2">
      {lines.map((l, i) => <line key={i} x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} stroke={W} />)}
      {lit.map((l, i) => <line key={'l' + i} x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} stroke={R} strokeWidth="2" />)}
      {cols.map((col, c) => col.map(y => {
        const on = lit.some(l => (l[0] === x[c] && l[1] === y) || (l[2] === x[c] && l[3] === y));
        return <circle key={c + '-' + y} cx={x[c]} cy={y} r={on ? 10 : 8} fill={on ? R : '#0f0f10'} stroke={on ? R : W} strokeWidth="1.5" />;
      }))}
    </g>
  );
}

function Cloud() {
  // Nested cloud outlines like contour lines, with a few connected regions beneath.
  const cloud = 'M120 300 a70 70 0 0 1 40 -128 a100 100 0 0 1 188 -10 a80 80 0 0 1 36 138 z';
  return (
    <g fill="none" strokeWidth="1.5">
      {[1.25, 1.12, 1].map((s, i) => (
        <path key={s} d={cloud} transform={`translate(${260 - 260 * s} ${240 - 240 * s}) scale(${s})`} stroke={i === 2 ? R : W} />
      ))}
      {[150, 260, 370].map(cx => <g key={cx}><line x1="260" y1="300" x2={cx} y2="410" stroke={W} /><rect x={cx - 34} y="410" width="68" height="44" rx="8" stroke={cx === 260 ? R : W} /></g>)}
    </g>
  );
}

function Engineering() {
  // A gear on a build pipeline: steps passing through a quality check.
  const teeth = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <g fill="none" strokeWidth="1.5">
      <g transform="translate(290 220)" stroke={R}>
        {teeth.map(a => <rect key={a} x="-10" y="-104" width="20" height="26" rx="3" transform={`rotate(${a})`} />)}
        <circle r="82" /><circle r="34" />
      </g>
      <g stroke={W}>
        <line x1="40" y1="430" x2="500" y2="430" />
        {[70, 180, 290, 400].map((cx, i) => <g key={cx}><circle cx={cx} cy="430" r="16" fill="#0f0f10" stroke={i === 2 ? R : W} />{i === 2 && <path d={`M${cx - 7} 430 l5 5 l9 -10`} stroke={R} />}</g>)}
      </g>
    </g>
  );
}

const MOTIFS = { 'Digital Engineering': Digital, 'Artificial Intelligence': AI, Cloud, Engineering };

export default function Motif({ name }) {
  const Art = MOTIFS[name] || Digital;
  return (
    <svg className="cs-motif" viewBox="0 0 560 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <pattern id="cs-dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="rgba(255,255,255,.07)" /></pattern>
      </defs>
      <rect width="560" height="560" fill="url(#cs-dots)" />
      <Art />
    </svg>
  );
}
