import type { TaxonomyCategory } from './types';

export default function getTaxonCategory(taxon: string): TaxonomyCategory {
  if (/\(Domestic|Feral/.test(taxon)) {
    return 'domestic';
  }

  if (/\(hybrid\)/.test(taxon)) {
    return 'hybrid';
  }

  return 'species';
}
