/**
 * Hero "Software" scene: a generic, unbranded code editor where an AI assistant writes a function.
 * A request appears in the side panel, the code types itself in, a grey suggestion appears and is accepted,
 * then the tests pass. Pure CSS timing (restarts whenever the scene is remounted with a new key).
 */

// [class, text] tokens per line. k keyword, f function, s string, n number, c comment, p plain
const BASE = [
  [['k', 'import'], ['p', ' { forecast } '], ['k', 'from'], ['s', " './models/demand'"], ['p', ';']],
  [],
  [['k', 'export async function'], ['f', ' planInventory'], ['p', '(store) {']],
  [['p', '  '], ['k', 'const'], ['p', ' history = '], ['k', 'await'], ['p', ' sales.'], ['f', 'last'], ['p', '('], ['n', '90'], ['p', ', store.id);']],
  [['p', '  '], ['k', 'const'], ['p', ' demand = '], ['f', 'forecast'], ['p', '(history, { horizon: '], ['n', '14'], ['p', ' });']],
];
const SUGGEST = [
  [['p', '  '], ['k', 'return'], ['p', ' demand.'], ['f', 'map'], ['p', '(d => ({']],
  [['p', '    sku: d.sku,']],
  [['p', '    reorder: d.expected - store.stock[d.sku],']],
  [['p', '  }));']],
];
const END = [[['p', '}']]];

const len = line => line.reduce((s, [, t]) => s + t.length, 0);
const TIMED = BASE.reduce((acc, line) => {
  const l = len(line);
  const prev = acc[acc.length - 1];
  const d = prev ? prev.d + prev.t : 0.7;
  acc.push({ line, l, d, t: l ? Math.max(0.18, l * 0.012) : 0.05 });
  return acc;
}, []);
const Tokens = ({ line }) => line.map(([c, t], i) => <span key={i} className={`cs-${c}`}>{t}</span>);

export function CodeScene({ active }) {
  return (
    <div className={`cs ${active ? 'is-on' : ''}`}>
      <div className="cs-win">
        <div className="cs-bar">
          <span className="cs-dots"><i /><i /><i /></span>
          <span className="cs-tab is-on">inventory.ts</span>
          <span className="cs-tab">demand.ts</span>
        </div>
        <div className="cs-body">
          <div className="cs-code">
            {TIMED.map(({ line, l, d, t }, n) => (
              <div key={`b${n}`} className="cs-row">
                <span className="cs-ln">{n + 1}</span>
                <span className="cs-type" style={{ '--n': l, '--d': `${d}s`, '--t': `${t}s` }}><Tokens line={line} /></span>
              </div>
            ))}
            <div className="cs-suggest">
              {SUGGEST.map((line, n) => (
                <div key={`s${n}`} className="cs-row">
                  <span className="cs-ln">{BASE.length + n + 1}</span>
                  <span className="cs-ghost"><Tokens line={line} /></span>
                </div>
              ))}
              <span className="cs-hint"><kbd>Tab</kbd> Accept suggestion</span>
            </div>
            {END.map((line, n) => (
              <div key={`e${n}`} className="cs-row cs-end">
                <span className="cs-ln">{BASE.length + SUGGEST.length + n + 1}</span>
                <span><Tokens line={line} /></span>
              </div>
            ))}
          </div>
          <aside className="cs-chat">
            <p className="cs-chat-h">Assistant</p>
            <p className="cs-msg cs-msg--me">Forecast 14 days of demand and suggest reorders per SKU.</p>
            <p className="cs-msg cs-msg--ai">
              <span className="cs-typing"><i /><i /><i /></span>
              <span className="cs-reply">Added <code>planInventory()</code>: 90 days of sales in, a reorder quantity per SKU out.</span>
            </p>
          </aside>
        </div>
        <div className="cs-status">
          <span>TypeScript</span>
          <span className="cs-pass">12 tests passed</span>
        </div>
      </div>
    </div>
  );
}
