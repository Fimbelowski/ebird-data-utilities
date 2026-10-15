import { describe, expect, it } from 'vitest';

import type Barchart from '../parseBarchart/types';
import buildYearlyRoadmap, { type Options } from './buildYearlyRoadmap';

const EXAMPLE_BARCHART: Barchart = {
  numTaxa: 0,
  sampleSizes: [],
  taxonToFrequencies: new Map(),
};

const EXAMPLE_OPTIONS: Options = {
  minimumFrequencyThreshold: 0.05,
  minimumWeeksPerMonthAtThreshold: 3,
};

describe('buildYearlyRoadmap', () => {
  it('throws when the minimumFrequencyThreshold is NaN', () => {
    expect(() =>
      buildYearlyRoadmap(EXAMPLE_BARCHART, {
        ...EXAMPLE_OPTIONS,
        // @ts-ignore
        minimumFrequencyThreshold: NaN,
      }),
    ).toThrow();
  });

  it('throws when the minimumFrequencyThreshold option is less than 0 or is greater than 1', () => {
    expect(() =>
      buildYearlyRoadmap(EXAMPLE_BARCHART, {
        ...EXAMPLE_OPTIONS,
        minimumFrequencyThreshold: -0.01,
      }),
    ).toThrow();

    expect(() =>
      buildYearlyRoadmap(EXAMPLE_BARCHART, {
        ...EXAMPLE_OPTIONS,
        minimumFrequencyThreshold: 1.01,
      }),
    ).toThrow();
  });
});
