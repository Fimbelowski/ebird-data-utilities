import { describe, expect, it } from 'vitest';

import { isNonEmptyStringOrThrow } from './isNonEmptyStringOrThrow';

describe('isNonEmptyStringOrThrow', () => {
  it('should throw when an empty string is passed in', () => {
    expect(() => isNonEmptyStringOrThrow('')).toThrow('Empty string received');
  });

  it('should return true when a non-empty string is passed in', () => {
    expect(isNonEmptyStringOrThrow('apple')).toBe(true);
    expect(isNonEmptyStringOrThrow('abc')).toBe(true);
    expect(isNonEmptyStringOrThrow('EEEEEEEEEEEEEEEEEEEEEEEEEEEE')).toBe(true);
  });
});
