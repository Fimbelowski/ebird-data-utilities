import { describe, expect, it } from 'vitest';

import isValidSampleSizesOrThrow, {
  EXPECTED_LENGTH,
} from './isValidSampleSizesOrThrow';

export const EXAMPLE_VALID_SAMPLE_SIZES = Array(EXPECTED_LENGTH).fill(1);

describe('isValidSampleSizesOrThrow', () => {
  it('throws when an array with an invalid length is passed in', () => {
    expect(() =>
      isValidSampleSizesOrThrow(Array(EXPECTED_LENGTH - 1).fill(1)),
    ).toThrow();
    expect(() =>
      isValidSampleSizesOrThrow(Array(EXPECTED_LENGTH + 1).fill(1)),
    ).toThrow();
  });

  it('throws when an array containing NaN is passed in', () => {
    expect(() =>
      isValidSampleSizesOrThrow([
        ...EXAMPLE_VALID_SAMPLE_SIZES.slice(0, -1),
        NaN,
      ]),
    ).toThrow();
  });

  it('throws when an array containing negative values is passed in', () => {
    expect(() =>
      isValidSampleSizesOrThrow([
        ...EXAMPLE_VALID_SAMPLE_SIZES.slice(0, -1),
        -1,
      ]),
    ).toThrow();
  });

  it('throws when an array containing non-integer values is passed in', () => {
    expect(() =>
      isValidSampleSizesOrThrow([
        ...EXAMPLE_VALID_SAMPLE_SIZES.slice(0, -1),
        1.5,
      ]),
    ).toThrow();

    expect(() =>
      isValidSampleSizesOrThrow([
        ...EXAMPLE_VALID_SAMPLE_SIZES.slice(0, -1),
        Infinity,
      ]),
    ).toThrow();
  });
});
