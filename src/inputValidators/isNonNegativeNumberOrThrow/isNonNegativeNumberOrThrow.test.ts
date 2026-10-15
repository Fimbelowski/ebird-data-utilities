import { describe, expect, it } from 'vitest';

import isNonNegativeNumberOrThrow from './isNonNegativeNumberOrThrow';

describe('isNonNegativeNumberOrThrow', () => {
  it('throws when the a negative number is passed in', () => {
    expect(() => isNonNegativeNumberOrThrow(-1)).toThrow();
    expect(() => isNonNegativeNumberOrThrow(-0.0000001)).toThrow();
    expect(() => isNonNegativeNumberOrThrow(-Infinity)).toThrow();
  });

  it('returns true when a non-negative number is passed in', () => {
    expect(isNonNegativeNumberOrThrow(0)).toBe(true);
    expect(isNonNegativeNumberOrThrow(0.00001)).toBe(true);
    expect(isNonNegativeNumberOrThrow(1)).toBe(true);
    expect(isNonNegativeNumberOrThrow(Infinity)).toBe(true);
  });
});
