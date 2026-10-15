import { describe, expect, it } from 'vitest';

import type Barchart from '../../parseBarchart/types';
import { EXAMPLE_VALID_SAMPLE_SIZES } from '../isValidSampleSizesOrThrow/isValidSampleSizesOrThrow.test';
import isValidBarchartOrThrow from './isValidBarchartOrThrow';

const SAMPLE_SIZES_EXPECTED_LENGTH = 48;

const EXAMPLE_VALID_BARCHART: Barchart = {
  numTaxa: 0,
  sampleSizes: Array(SAMPLE_SIZES_EXPECTED_LENGTH).fill(1),
  taxonToFrequencies: new Map(),
};

describe('isValidBarchartOrThrow', () => {
  it('throws when a non-object value is passed in', () => {
    expect(() => isValidBarchartOrThrow(0)).toThrow();
    expect(() => isValidBarchartOrThrow('apple')).toThrow();
    expect(() => isValidBarchartOrThrow(undefined)).toThrow();
    expect(() => isValidBarchartOrThrow({})).toThrow();
  });

  it('throws when null is passed in', () => {
    expect(() => isValidBarchartOrThrow(null)).toThrow();
  });

  it('throws when an object with missing or extra keys is passed in', () => {
    const barchartWithMissingKeys = { ...EXAMPLE_VALID_BARCHART };
    // @ts-ignore
    delete barchartWithMissingKeys.numTaxa;

    const barchartWithExtraKeys = { ...EXAMPLE_VALID_BARCHART, a: 'apple' };

    expect(() => isValidBarchartOrThrow(barchartWithMissingKeys)).toThrow();
    expect(() => isValidBarchartOrThrow(barchartWithExtraKeys)).toThrow();
  });

  it('throws when numTaxa is NaN', () => {
    expect(() =>
      isValidBarchartOrThrow({ ...EXAMPLE_VALID_BARCHART, numTaxa: NaN }),
    ).toThrow();
  });

  it('throws when numTaxa is negative', () => {
    expect(() =>
      isValidBarchartOrThrow({ ...EXAMPLE_VALID_BARCHART, numTaxa: -1 }),
    ).toThrow();
  });

  it('throws when numTaxa is not an integer', () => {
    expect(() =>
      isValidBarchartOrThrow({ ...EXAMPLE_VALID_BARCHART, numTaxa: 1.5 }),
    ).toThrow();
  });

  it('throws when sampleSizes is invalid', () => {
    expect(() =>
      isValidBarchartOrThrow({
        ...EXAMPLE_VALID_BARCHART,
        sampleSizes: [...EXAMPLE_VALID_SAMPLE_SIZES, 1],
      }),
    ).toThrow();

    expect(() =>
      isValidBarchartOrThrow({
        ...EXAMPLE_VALID_BARCHART,
        sampleSizes: [...EXAMPLE_VALID_SAMPLE_SIZES.slice(0, -1)],
      }),
    ).toThrow();

    expect(() =>
      isValidBarchartOrThrow({
        ...EXAMPLE_VALID_BARCHART,
        sampleSizes: [...EXAMPLE_VALID_SAMPLE_SIZES.slice(0, -1), -1],
      }),
    ).toThrow();

    expect(() =>
      isValidBarchartOrThrow({
        ...EXAMPLE_VALID_BARCHART,
        sampleSizes: [...EXAMPLE_VALID_SAMPLE_SIZES.slice(0, -1), NaN],
      }),
    ).toThrow();

    expect(() =>
      isValidBarchartOrThrow({
        ...EXAMPLE_VALID_BARCHART,
        sampleSizes: [...EXAMPLE_VALID_SAMPLE_SIZES.slice(0, -1), 1.5],
      }),
    ).toThrow();
  });
});
