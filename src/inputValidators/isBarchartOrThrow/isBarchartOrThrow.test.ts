import { describe, expect, it } from 'vitest';

import type Barchart from '../../parseBarchart/types';
import isBarchartOrThrow from './isBarchartOrThrow';

const EXAMPLE_BARCHART: Barchart = {
  numTaxa: 0,
  sampleSizes: [],
  taxonToFrequencies: new Map(),
};

describe('isBarchartOrThrow', () => {
  it('throws if a non-object is passed in', () => {
    expect(() => isBarchartOrThrow('apple')).toThrow();
  });

  it('throws if null is passed in', () => {
    expect(() => isBarchartOrThrow(null)).toThrow();
  });

  it('throws if an object with non-matching keys is passed in', () => {
    const barchartWithMissingKeys = { ...EXAMPLE_BARCHART };
    // @ts-ignore
    delete barchartWithMissingKeys.numTaxa;

    const barchartWithExtraKeys = { ...EXAMPLE_BARCHART, a: 'apple' };

    expect(() => isBarchartOrThrow(barchartWithMissingKeys)).toThrow();
    expect(() => isBarchartOrThrow(barchartWithExtraKeys)).toThrow();
  });

  it('returns true if a barchart is passed in', () => {
    expect(isBarchartOrThrow(EXAMPLE_BARCHART)).toBe(true);
  });
});
