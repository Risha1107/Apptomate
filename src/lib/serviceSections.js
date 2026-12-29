/* Helpers shared by the rebuilt service pages. */
export const pad = n => String(n).padStart(2, '0');
export const sec = (P, re) => P.sections.find(s => re.test(s.title));
export const list = s => s.blocks.flatMap(b => (b.type === 'items' ? b.items : [])).map(i => ({ ...i, text: i.description }));
