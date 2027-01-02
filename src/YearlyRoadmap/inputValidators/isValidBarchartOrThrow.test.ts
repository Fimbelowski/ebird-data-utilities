import { describe, expect, it } from 'vitest';

import type { Barchart } from '../parseBarchart/types';
import { isValidBarchartOrThrow } from './isValidBarchartOrThrow';
import { NUM_WEEKS_PER_YEAR } from '../yearlyRoadmap/constants';

const EXAMPLE_VALID_FREQUENCIES = [
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.0070941, 0, 0, 0, 0, 0, 0.0047342, 0, 0, 0,
  0.0053375, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0,
];

const EXAMPLE_VALID_SAMPLE_SIZES = Array(NUM_WEEKS_PER_YEAR).fill(1);

const EXAMPLE_VALID_TAXON_TO_FREQUENCIES: Map<string, number[]> = new Map([
  [
    'Black-bellied Whistling-Duck',
    [
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.0070941, 0, 0, 0, 0, 0, 0.0047342, 0, 0,
      0, 0.0053375, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0,
    ],
  ],
  [
    'Snow Goose',
    [
      0.0010093, 0.0063358, 0.0011099, 0.0005988, 0.0015, 0.0002865, 0,
      0.0003547, 0.0091859, 0.0036671, 0.0035471, 0.0037636, 0.0096007,
      0.0021401, 0.0025619, 0.0021231, 0.0012174, 0.0013017, 0.0015, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.0007307, 0.0015305, 0, 0.0013807,
      0.0004755, 0.000471, 0.0015, 0.0015, 0.0011331, 0.0016657, 0.0015,
      0.0011303,
    ],
  ],
  [
    "Ross's Goose",
    [
      0.0010093, 0, 0, 0, 0, 0, 0, 0, 0.0003168, 0, 0.00191, 0.0003764, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0.0028531, 0.0169571, 0.0131048, 0.0069495, 0.0050992, 0.004442,
      0.0010025, 0.0014128,
    ],
  ],
]);

export const EXAMPLE_VALID_BARCHART: Barchart = {
  numTaxa: 0,
  sampleSizes: EXAMPLE_VALID_SAMPLE_SIZES,
  taxonToFrequencies: EXAMPLE_VALID_TAXON_TO_FREQUENCIES,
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

  it('throws when sampleSizes has an invalid length', () => {
    expect(() =>
      isValidBarchartOrThrow({
        ...EXAMPLE_VALID_BARCHART,
        sampleSizes: Array(NUM_WEEKS_PER_YEAR - 1).fill(1),
      }),
    ).toThrow();
  });

  it('throws when sampleSizes contains NaN', () => {
    expect(() =>
      isValidBarchartOrThrow({
        ...EXAMPLE_VALID_BARCHART,
        sampleSizes: [...EXAMPLE_VALID_SAMPLE_SIZES.slice(0, -1), NaN],
      }),
    ).toThrow();
  });

  it('throws when sampleSizes contains negative values', () => {
    expect(() =>
      isValidBarchartOrThrow({
        ...EXAMPLE_VALID_BARCHART,
        sampleSizes: [...EXAMPLE_VALID_SAMPLE_SIZES.slice(0, -1), -1],
      }),
    ).toThrow();
  });

  it('throws when sampleSizer contains non-integer values', () => {
    expect(() =>
      isValidBarchartOrThrow({
        ...EXAMPLE_VALID_BARCHART,
        sampleSizes: [
          ...EXAMPLE_VALID_SAMPLE_SIZES.slice(0, -2),
          1.5,
          Infinity,
        ],
      }),
    ).toThrow();
  });

  it('throws if any taxon are an empty string', () => {
    expect(() =>
      isValidBarchartOrThrow({
        ...EXAMPLE_VALID_BARCHART,
        taxonToFrequencies: new Map([['', EXAMPLE_VALID_FREQUENCIES]]),
      }),
    ).toThrow();
  });

  it("throws if any taxon's frequencies has a length other than NUM_WEEKS_PER_YEAR", () => {
    expect(() =>
      isValidBarchartOrThrow({
        ...EXAMPLE_VALID_BARCHART,
        taxonToFrequencies: new Map([
          ['Mallard', Array(NUM_WEEKS_PER_YEAR - 1).fill(1)],
        ]),
      }),
    ).toThrow();

    expect(() =>
      isValidBarchartOrThrow({
        ...EXAMPLE_VALID_BARCHART,
        taxonToFrequencies: new Map([
          ['Mallard', Array(NUM_WEEKS_PER_YEAR + 1).fill(1)],
        ]),
      }),
    ).toThrow();
  });

  it('throws if any frequency value is NaN', () => {
    expect(() =>
      isValidBarchartOrThrow({
        ...EXAMPLE_VALID_BARCHART,
        taxonToFrequencies: new Map([
          ['Mallard', [...EXAMPLE_VALID_FREQUENCIES.slice(0, -1), NaN]],
        ]),
      }),
    ).toThrow();
  });

  it('throws if any frequency value is less than 0 or greater than 1', () => {
    expect(() =>
      isValidBarchartOrThrow({
        ...EXAMPLE_VALID_BARCHART,
        taxonToFrequencies: new Map([
          ['Mallard', [...EXAMPLE_VALID_FREQUENCIES.slice(0, -1), -1]],
        ]),
      }),
    ).toThrow();

    expect(() =>
      isValidBarchartOrThrow({
        ...EXAMPLE_VALID_BARCHART,
        taxonToFrequencies: new Map([
          ['Mallard', [...EXAMPLE_VALID_FREQUENCIES.slice(0, -1), 1.5]],
        ]),
      }),
    ).toThrow();

    expect(() =>
      isValidBarchartOrThrow({
        ...EXAMPLE_VALID_BARCHART,
        taxonToFrequencies: new Map([
          ['Mallard', [...EXAMPLE_VALID_FREQUENCIES.slice(0, -1), Infinity]],
        ]),
      }),
    ).toThrow();
  });

  it('returns true when a valid barchart is passed in', () => {
    expect(isValidBarchartOrThrow(EXAMPLE_VALID_BARCHART)).toBe(true);
  });
});
