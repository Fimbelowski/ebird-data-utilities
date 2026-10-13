import { describe, expect, it } from 'vitest';

import isNonEmptyStringOrThrow from './isNonEmptyStringOrThrow';

describe('isNonEmptyStringOrThrow', () => {
  it('throws when a non-string argument is received', () => {
    // @ts-ignore
    expect(() => isNonEmptyStringOrThrow(0)).toThrow();

    // @ts-ignore
    expect(() => isNonEmptyStringOrThrow(false)).toThrow();

    // @ts-ignore
    expect(() => isNonEmptyStringOrThrow({})).toThrow();

    // @ts-ignore
    expect(() => isNonEmptyStringOrThrow(undefined)).toThrow();
  });

  it('should return true when a non-empty string is passed in', () => {
    expect(isNonEmptyStringOrThrow('apple')).toBe(true);
  });

  it('should throw when an empty string is passed in', () => {
    expect(() => isNonEmptyStringOrThrow('')).toThrow('Empty string received');
  });
});
