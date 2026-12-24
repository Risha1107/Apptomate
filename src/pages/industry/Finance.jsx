import { IndustryRich } from './IndustryRich.jsx';
import { FIN } from './financeCopy.js';

/** Financial Services keeps its rewritten copy (financeCopy.js) in the shared industry layout. */
export default function FinanceSections() {
  return <IndustryRich D={{ ...FIN, industry: 'Financial Services' }} />;
}
