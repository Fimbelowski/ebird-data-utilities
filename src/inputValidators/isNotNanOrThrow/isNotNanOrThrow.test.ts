import { describe, expect, it } from 'vitest';

import { isNotNanOrThrow } from './isNotNanOrThrow';

describe('isNotNanOrThrow', () => {
  it('throws when passes NaN', () => {
    expect(() => isNotNanOrThrow(NaN)).toThrow();
  });

  it('returns true when a non-NaN value is passed in', () => {
    expect(isNotNanOrThrow(0)).toBe(true);

    expect(isNotNanOrThrow('apple')).toBe(true);

    expect(isNotNanOrThrow({})).toBe(true);

    expect(isNotNanOrThrow(undefined)).toBe(true);
  });
});
