import { describe, expect, it } from 'vitest';

import isNotNullOrThrow from './isNotNullOrThrow';

describe('isNotNullOrThrow', () => {
  it('throws when passed null', () => {
    expect(() => isNotNullOrThrow(null)).toThrow();
  });

  it('returns true when passed a non-null value', () => {
    expect(isNotNullOrThrow({})).toBe(true);
    expect(isNotNullOrThrow(0)).toBe(true);
    expect(isNotNullOrThrow(undefined)).toBe(true);
  });
});
