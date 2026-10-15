import { describe, expect, it } from 'vitest';

import isValidSampleSizesOrThrow, {
  EXPECTED_LENGTH,
} from './isValidSampleSizesOrThrow';

// Length of 48
export const EXAMPLE_VALID_SAMPLE_SIZES = [
  1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
  1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
];

describe('isValidSampleSizesOrThrow', () => {
  it('throws when a non-array value is passed in', () => {
    expect(() => isValidSampleSizesOrThrow(0)).toThrow();
    expect(() => isValidSampleSizesOrThrow({})).toThrow();
    expect(() => isValidSampleSizesOrThrow(null)).toThrow();
    expect(() => isValidSampleSizesOrThrow(undefined)).toThrow();
    expect(() => isValidSampleSizesOrThrow('')).toThrow();
  });

  it('throws when an array with an invalid length is passed in', () => {
    expect(() =>
      isValidSampleSizesOrThrow(Array(EXPECTED_LENGTH - 1).fill(1)),
    ).toThrow();
    expect(() =>
      isValidSampleSizesOrThrow(Array(EXPECTED_LENGTH + 1).fill(1)),
    ).toThrow();
  });

  it('throws when an array containing non-number values is passed in', () => {
    expect(() =>
      isValidSampleSizesOrThrow([
        ...EXAMPLE_VALID_SAMPLE_SIZES.slice(0, -1),
        '1',
      ]),
    ).toThrow();

    expect(() =>
      isValidSampleSizesOrThrow([
        ...EXAMPLE_VALID_SAMPLE_SIZES.slice(0, -1),
        true,
      ]),
    ).toThrow();

    expect(() =>
      isValidSampleSizesOrThrow([
        ...EXAMPLE_VALID_SAMPLE_SIZES.slice(0, -1),
        {},
      ]),
    ).toThrow();

    expect(() =>
      isValidSampleSizesOrThrow([
        ...EXAMPLE_VALID_SAMPLE_SIZES.slice(0, -1),
        null,
      ]),
    ).toThrow();

    expect(() =>
      isValidSampleSizesOrThrow([
        ...EXAMPLE_VALID_SAMPLE_SIZES.slice(0, -1),
        undefined,
      ]),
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
        ...EXAMPLE_VALID_SAMPLE_SIZES.slice(0, -2),
        1.5,
        Infinity,
      ]),
    ).toThrow();
  });
});
