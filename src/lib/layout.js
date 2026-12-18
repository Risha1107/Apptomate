/** Pick a layout from what the section is about. */
export function layoutFor(title) {
  if (/Impact|Why Businesses|Enables/.test(title)) return 'swap';
  if (/Technology|Ecosystem|Architecture/.test(title)) return 'console';
  if (/Future|Principles|Next-Generation|Solutions We Deliver/.test(title)) return 'bento';
  if (/Capabilities|Foundations/.test(title)) return 'pixel';
  return 'glow';
}
