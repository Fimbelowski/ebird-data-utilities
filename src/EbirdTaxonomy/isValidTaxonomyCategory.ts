import { ALL_TAXONOMY_CATEGORIES, type TaxonomyCategory } from './types';

export function isValidTaxonomyCategory(
  maybeValidTaxonomyCategory: string,
): maybeValidTaxonomyCategory is TaxonomyCategory {
  // @ts-ignore
  return ALL_TAXONOMY_CATEGORIES.includes(maybeValidTaxonomyCategory);
}
