import { C } from './content.js';

/** Case studies that back up a service or industry page: direct matches first, then the closest service, then the latest. */
const SERVICE_NAME = {
  'digital-engineering': 'Digital Engineering',
  'artificial-intelligence': 'Artificial Intelligence',
  cloud: 'Cloud',
  engineering: 'Engineering',
};

export const outcomeOf = cs => {
  const o = cs?.content?.sections?.find(x => /Outcome/.test(x.heading));
  return o ? o.body.split(/(?<=\.)\s+/)[0] : null;
};

/** Direct matches first; otherwise the closest service match; otherwise the latest case study. */
export function casesFor({ industry, service }) {
  const all = C.caseStudies;
  const name = service && SERVICE_NAME[service];
  let hit = all.filter(c => (industry && c.industry === industry) || (name && c.service === name));
  if (!hit.length && service === 'engineering') hit = all.filter(c => c.service === 'Digital Engineering');
  if (!hit.length) hit = all.slice(0, 1);
  return hit.slice(0, 3);
}
