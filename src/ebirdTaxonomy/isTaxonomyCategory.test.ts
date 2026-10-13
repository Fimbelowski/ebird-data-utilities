import { describe, expect, it } from 'vitest';

import isTaxonomyCategory from './isTaxonomyCategory';

describe('isTaxonomyCategory', () => {
  it('throws when passed a non-string value', () => {
    // @ts-ignore
    expect(() => isTaxonomyCategory(0)).toThrow('Non-string argument');

    // @ts-ignore
    expect(() => isTaxonomyCategory(false)).toThrow('Non-string argument');

    // @ts-ignore
    expect(() => isTaxonomyCategory({})).toThrow('Non-string argument');

    // @ts-ignore
    expect(() => isTaxonomyCategory(undefined)).toThrow('Non-string argument');
  });

  it('returns false when passed an empty string', () => {
    expect(isTaxonomyCategory('')).toBe(false);
  });

  it('returns true when passed "domestic"', () => {
    expect(isTaxonomyCategory('domestic')).toBe(true);
  });

  it('returns true when passed "form"', () => {
    expect(isTaxonomyCategory('form')).toBe(true);
  });

  it('returns true when passed "hybrid"', () => {
    expect(isTaxonomyCategory('hybrid')).toBe(true);
  });

  it('returns true when passed "issf"', () => {
    expect(isTaxonomyCategory('issf')).toBe(true);
  });

  it('returns true when passed "intergrade"', () => {
    expect(isTaxonomyCategory('intergrade')).toBe(true);
  });

  it('returns true when passed "slash"', () => {
    expect(isTaxonomyCategory('slash')).toBe(true);
  });

  it('returns true when passed "species"', () => {
    expect(isTaxonomyCategory('species')).toBe(true);
  });

  it('returns true when passed "spuh"', () => {
    expect(isTaxonomyCategory('spuh')).toBe(true);
  });

  it('is case insensitive', () => {
    expect(isTaxonomyCategory('FORM')).toBe(true);
    expect(isTaxonomyCategory('sPeCiEs')).toBe(true);
    expect(isTaxonomyCategory('Domestic')).toBe(true);
  });
});
