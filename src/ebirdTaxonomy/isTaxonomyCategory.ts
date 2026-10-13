import type { TaxonomyCategory } from './types';

const TAXONOMY_CATEGORIES = [
  'domestic',
  'form',
  'hybrid',
  'issf',
  'intergrade',
  'slash',
  'species',
  'spuh',
];

export default function isTaxonomyCategory(
  value: string,
): value is TaxonomyCategory {
  if (typeof value !== 'string') {
    throw new Error(`Non-string argument ${value} received.`);
  }

  return TAXONOMY_CATEGORIES.includes(value.toLowerCase());
}
