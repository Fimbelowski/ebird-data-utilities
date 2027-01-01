import { describe, expect, it } from 'vitest';

import { isArrayWithExactLengthOrThrow } from './isArrayWithExactLengthOrThrow';

describe('isArrayWithExactLengthOrThrow', () => {
  it('throws when an array with a length unequal to the length argument is passed in', () => {
    expect(() => isArrayWithExactLengthOrThrow([], 1)).toThrow();
    expect(() => isArrayWithExactLengthOrThrow(['a', 'b', 'c'], 5)).toThrow();
  });

  it('returns true when an array with a length equal to the length argument is passed in', () => {
    expect(() => isArrayWithExactLengthOrThrow([], 0));
    expect(() => isArrayWithExactLengthOrThrow(['a', 'b', 'c'], 3));
  });
});
