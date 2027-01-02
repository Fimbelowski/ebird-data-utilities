import { describe, expect, it } from 'vitest';

import { isSafeIntegerOrThrow } from './isSafeIntegerOrThrow';

describe('isSafeIntegerOrThrow', () => {
  it('throws when NaN is passed in', () => {
    expect(() => isSafeIntegerOrThrow(NaN)).toThrow();
  });

  it('throws when Infinity is passed in', () => {
    expect(() => isSafeIntegerOrThrow(Infinity)).toThrow();
    expect(() => isSafeIntegerOrThrow(-Infinity)).toThrow();
  });

  it('throws when a non-integer is passed in', () => {
    expect(() => isSafeIntegerOrThrow(0.1)).toThrow();
    expect(() => isSafeIntegerOrThrow(0.00001)).toThrow();
    expect(() => isSafeIntegerOrThrow(0.5)).toThrow();
  });

  it('returns true when a safe integer is passed in', () => {
    expect(isSafeIntegerOrThrow(0)).toBe(true);
    expect(isSafeIntegerOrThrow(1)).toBe(true);
    expect(isSafeIntegerOrThrow(-1)).toBe(true);
    expect(isSafeIntegerOrThrow(1.0)).toBe(true);
    expect(isSafeIntegerOrThrow(2 ** 53 - 1)).toBe(true);
  });
});
