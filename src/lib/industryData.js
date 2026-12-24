import { C } from './content.js';

/** Turn an industry's content.json sections into the shape the components above take. */
export function industryData(slug) {
  const P = C.industries[slug];
  const out = {};
  for (const s of P.sections) {
    const items = (s.blocks.find(b => b.type === 'items')?.items || []).map(x => ({ icon: x.icon, title: x.title, text: x.description }));
    const chips = s.blocks.find(b => b.type === 'chips')?.items;
    const cta = s.blocks.find(b => b.type === 'cta');
    const image = s.blocks.find(b => b.type === 'image');
    const sec = { title: s.title, intro: s.intro, items, chips, cta: cta && { to: cta.to, label: cta.label }, image };
    if (s.eyebrow === 'Our Mission') out.mission = sec;
    else if (s.eyebrow === 'What We Deliver') out.capabilities = sec;
    else if (s.eyebrow === 'Solutions') out.solutions = sec;
    else if (s.eyebrow === 'Technology Stack') out.tech = sec;
    else if (s.eyebrow === 'Innovation') out.innovation = sec;
    else if (/Compliance|Security/.test(s.eyebrow)) out.compliance = sec;
    else if (s.eyebrow === 'Why Apptomate') out.benefits = sec;
  }
  out.close = P.close;
  out.industry = P.hero.titleParts.join(' ');
  return out;
}
