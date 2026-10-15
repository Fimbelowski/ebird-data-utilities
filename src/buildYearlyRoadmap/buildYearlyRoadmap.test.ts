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
  it('throws when the barchart argument is passes a non-barchart value', () => {
    // @ts-ignore
    expect(() => buildYearlyRoadmap(false, EXAMPLE_OPTIONS)).toThrow();

    // @ts-ignore
    expect(() => buildYearlyRoadmap({}, EXAMPLE_OPTIONS)).toThrow();

    // @ts-ignore
    expect(() => buildYearlyRoadmap(null, EXAMPLE_OPTIONS)).toThrow();

    // @ts-ignore
    expect(() => buildYearlyRoadmap(undefined, EXAMPLE_OPTIONS)).toThrow();
  });

  it('throws when the options argument is passed an invalid value', () => {
    const optionsWithMissingKeys = {
      minimumFrequncyThreshold: EXAMPLE_OPTIONS.minimumFrequencyThreshold,
    };
    const optionsWithExtraKeys = { ...EXAMPLE_OPTIONS, a: 'apple' };

    // @ts-ignore
    expect(() => buildYearlyRoadmap(EXAMPLE_BARCHART, {})).toThrow();

    // @ts-ignore
    expect(() => buildYearlyRoadmap(EXAMPLE_BARCHART, null)).toThrow();

    // @ts-ignore
    expect(() => buildYearlyRoadmap(EXAMPLE_BARCHART, undefined)).toThrow();

    expect(() =>
      // @ts-ignore
      buildYearlyRoadmap(EXAMPLE_BARCHART, optionsWithMissingKeys),
    ).toThrow();

    // @ts-ignore
    expect(() =>
      buildYearlyRoadmap(EXAMPLE_BARCHART, optionsWithExtraKeys),
    ).toThrow();
  });

  it('throws when the minimumFrequencyThreshold option is not of type number or is NaN', () => {
    expect(() =>
      buildYearlyRoadmap(EXAMPLE_BARCHART, {
        ...EXAMPLE_OPTIONS,
        // @ts-ignore
        minimumFrequencyThreshold: 'apple',
      }),
    ).toThrow();

    expect(() =>
      buildYearlyRoadmap(EXAMPLE_BARCHART, {
        ...EXAMPLE_OPTIONS,
        // @ts-ignore
        minimumFrequencyThreshold: undefined,
      }),
    ).toThrow();

    expect(() =>
      buildYearlyRoadmap(EXAMPLE_BARCHART, {
        ...EXAMPLE_OPTIONS,
        // @ts-ignore
        minimumFrequencyThreshold: NaN,
      }),
    ).toThrow();
  });

  it('throws when the minimumFrequencyThreshold option is less than or equal to 0 or is greater than 1', () => {
    expect(
      buildYearlyRoadmap(EXAMPLE_BARCHART, {
        ...EXAMPLE_OPTIONS,
        minimumFrequencyThreshold: -0.01,
      }),
    ).toThrow();

    expect(
      buildYearlyRoadmap(EXAMPLE_BARCHART, {
        ...EXAMPLE_OPTIONS,
        minimumFrequencyThreshold: 0,
      }),
    ).toThrow();

    expect(
      buildYearlyRoadmap(EXAMPLE_BARCHART, {
        ...EXAMPLE_OPTIONS,
        minimumFrequencyThreshold: -0,
      }),
    ).toThrow();

    expect(
      buildYearlyRoadmap(EXAMPLE_BARCHART, {
        ...EXAMPLE_OPTIONS,
        minimumFrequencyThreshold: +0,
      }),
    ).toThrow();

    expect(
      buildYearlyRoadmap(EXAMPLE_BARCHART, {
        ...EXAMPLE_OPTIONS,
        minimumFrequencyThreshold: 1.01,
      }),
    ).toThrow();
  });
});
