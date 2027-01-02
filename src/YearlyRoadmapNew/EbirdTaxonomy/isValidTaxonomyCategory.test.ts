import { describe, expect, it } from 'vitest';

import { isValidTaxonomyCategory } from '../../YearlyRoadmapNew/EbirdTaxonomy/isValidTaxonomyCategory';

describe('isValidTaxonomyCategory', () => {
  it('returns true for valid taxonomy categories', () => {
    expect(isValidTaxonomyCategory('domestic')).toBe(true);
    expect(isValidTaxonomyCategory('form')).toBe(true);
    expect(isValidTaxonomyCategory('hybrid')).toBe(true);
    expect(isValidTaxonomyCategory('intergrade')).toBe(true);
    expect(isValidTaxonomyCategory('issf')).toBe(true);
    expect(isValidTaxonomyCategory('slash')).toBe(true);
    expect(isValidTaxonomyCategory('species')).toBe(true);
    expect(isValidTaxonomyCategory('spuh')).toBe(true);
  });

  it('returns false for invalid taxonomy categories', () => {
    expect(isValidTaxonomyCategory('')).toBe(false);
    expect(isValidTaxonomyCategory('duck')).toBe(false);
    expect(isValidTaxonomyCategory('apple')).toBe(false);
    expect(isValidTaxonomyCategory('sp')).toBe(false);
    expect(isValidTaxonomyCategory('subspecies')).toBe(false);
  });
});
