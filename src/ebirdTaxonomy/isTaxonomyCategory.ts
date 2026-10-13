import isTypeOrThrow from '../isTypeOrThrow/isTypeOrThrow';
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
  isTypeOrThrow(value, 'string');

  return TAXONOMY_CATEGORIES.includes(value.toLowerCase());
}
