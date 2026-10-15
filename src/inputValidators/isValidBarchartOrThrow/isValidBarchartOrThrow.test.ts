import { describe, expect, it, vi } from 'vitest';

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

    expect(() =>
      isValidBarchartOrThrow({ ...EXAMPLE_VALID_BARCHART, numTaxa: NaN }),
    ).toThrow();

    expect(() =>
      isValidBarchartOrThrow({ ...EXAMPLE_VALID_BARCHART, numTaxa: Infinity }),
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

  it('throws when taxonToFrequenciesIsInvalid', () => {});

  it('returns true when a valid barchart is passed in', () => {
    expect(isValidBarchartOrThrow(EXAMPLE_VALID_BARCHART)).toBe(true);
  });
});
