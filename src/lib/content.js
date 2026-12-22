import content from '../content/content.json';
import legal from '../content/legal.json';

// Icon choices: the original site's icons, except where one didn't fit its label.
// Keys resolve through icon-map.js (Phosphor Duotone).
const ICON_FIX = {
  'All Services': 'ph-squares-four',
  'All Insights': 'ph-compass',
  Solutions: 'ph-puzzle',
  'About Us': 'ph-identification',
  Careers: 'ph-briefcase',
  Contact: 'ph-chats',
  'Financial Services': 'ph-coins',
  'Private Equity': 'ph-chart-up',
  'Professional Services': 'ph-briefcase',
  'Government & Public Sector': 'ph-bank',
  'Innovation First': 'ph-bulb',
  'Client Partnership': 'ph-handshake',
  Excellence: 'ph-medal',
  'Competitive compensation': 'ph-money',
  'Health & wellness benefits': 'ph-heartbeat',
  'Professional development': 'ph-student',
  'Work with cutting-edge tech': 'ph-rocket',
  'Collaborative team culture': 'ph-users',
  Design: 'ph-pen',
  Build: 'ph-hammer',
  Scale: 'ph-trend',
  'Enhanced Digital Experiences': 'ph-sparkle',
  'Personalized Experiences': 'ph-user-focus',
  'Internal Business Applications': 'ph-app',
  'Large Language Models': 'ph-chat-text',
};
(function fixIcons(o) {
  if (Array.isArray(o)) return o.forEach(fixIcons);
  if (!o || typeof o !== 'object') return;
  if (o.icon) {
    const label = o.title || o.label || o.text;
    if (ICON_FIX[label]) o.icon = ICON_FIX[label];
  }
  Object.values(o).forEach(fixIcons);
})(content);

export const C = content;
export const LEGAL = legal;

// Unsplash URLs from the original site, resized per use.
export const img = (url, w = 1600) => (url ? url.replace(/([?&])w=\d+/, `$1w=${w}`) : url);

// Client logos, inlined by Vite into the single-file build.
const logoFiles = import.meta.glob('../assets/clients/*', { eager: true, import: 'default' });
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// Client logos traced to SVG in their original colours (white parts drawn in ink for the light page), inlined.
const logoSvgs = import.meta.glob('../assets/client-svg/*.svg', { eager: true, query: '?raw', import: 'default' });
export const clientLogoSvg = name => {
  const key = Object.keys(logoSvgs).find(k => k.split('/').pop().replace(/\.svg$/, '') === slug(name));
  return key ? logoSvgs[key] : null;
};
export const clientLogo = name => {
  const key = Object.keys(logoFiles).find(k => k.split('/').pop().replace(/\.[a-z]+$/, '') === slug(name));
  return key ? logoFiles[key] : null;
};

// Route titles (used by the page curtain and document.title)
const navChildren = content.nav.flatMap(n => [n, ...(n.children || [])]);
export function titleFor(path) {
  if (path === '/') return 'Home';
  const hit = navChildren.find(n => n.path === path);
  if (hit && hit.label !== 'All Services' && hit.label !== 'All Industries' && hit.label !== 'All Insights') return hit.label;
  const [, a, b] = path.split('/');
  const lists = { 'case-studies': content.caseStudies, blog: content.blog, solutions: content.solutions };
  if (b && lists[a]) return lists[a].find(x => x.slug === b)?.title || 'Apptomate';
  if (a === 'industries' && b) return content.industries[b]?.hero.titleParts.join(' ') || 'Industries';
  if (a === 'services' && b) return content.services[b]?.hero.titleParts.join(' ') || 'Services';
  const names = { services: 'Services', industries: 'Industries', insights: 'Insights', blog: 'Blog', 'case-studies': 'Case Studies', solutions: 'Solutions', about: 'About Us', careers: 'Careers', contact: 'Contact', privacy: 'Privacy Policy', terms: 'Terms of Service', cookies: 'Cookies Policy' };
  return names[a] || 'Apptomate';
}
