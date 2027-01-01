import { describe, expect, it } from 'vitest';

import { isBoundedNumberOrThrow } from './isBoundedNumberOrThrow';

describe('isBoundedNumberOrThrow', () => {
  it('throws when the lower bound is greater than the upper bound', () => {
    expect(() => isBoundedNumberOrThrow(0, 1, 0));
  });

  it('throws when the value passed in is not within the defined bounds', () => {
    expect(() => isBoundedNumberOrThrow(100, 0, 1)).toThrow();
  });

  it('returns true when the value passed in is with the defined bounds', () => {
    expect(isBoundedNumberOrThrow(0.1, 0, 1)).toBe(true);
    expect(isBoundedNumberOrThrow(5, 0, 10)).toBe(true);
    expect(isBoundedNumberOrThrow(9, 9, 9)).toBe(true);
  });
});
