import { describe, expect, it } from 'vitest';

import isNonNullObjectOrThrow from './isNonNullObjectOrThrow';

describe('isNonNullObjectOrThrow', () => {
  it('throws when passes a non-object value', () => {
    expect(() => isNonNullObjectOrThrow(false)).toThrow();
  });

  it('throws when passed null', () => {
    expect(() => isNonNullObjectOrThrow(null)).toThrow();
  });

  it('returns true when passed an object', () => {
    expect(isNonNullObjectOrThrow({})).toBe(true);
    expect(isNonNullObjectOrThrow([])).toBe(true);
    expect(isNonNullObjectOrThrow(new Map())).toBe(true);
  });
});
