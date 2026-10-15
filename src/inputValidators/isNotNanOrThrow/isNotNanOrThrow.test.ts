import { describe, expect, it } from 'vitest';

import isNonNanNumberOrThrow from './isNotNanOrThrow';

describe('isNotNanOrThrow', () => {
  it('throws when passes NaN', () => {
    expect(() => isNonNanNumberOrThrow(NaN)).toThrow();
  });

  it('returns true when a non-NaN value is passed in', () => {
    expect(isNonNanNumberOrThrow(0)).toBe(true);

    expect(isNonNanNumberOrThrow('apple')).toBe(true);

    expect(isNonNanNumberOrThrow({})).toBe(true);

    expect(isNonNanNumberOrThrow(undefined)).toBe(true);
  });
});
