import { describe, expect, it } from 'vitest';

import buildYearlyRoadmap, { type Options } from './buildYearlyRoadmap';
import exampleBarchartData from '../parseBarchart/testData/example.txt?raw';
import parseBarchart from '../parseBarchart/parseBarchart';
import parseRawEbirdTaxonomy from '../ebirdTaxonomy/parseRawEbirdTaxonomy';
import rawEbirdTaxonomy from '../ebirdTaxonomy/rawEbirdTaxonomy.txt?raw';

const EXAMPLE_VALID_BARCHART = parseBarchart(exampleBarchartData);

const EXAMPLE_VALID_OPTIONS: Options = {
  excludedSpecies: new Set(),
  minimumFrequencyThreshold: 0.05,
  minimumWeeksPerMonthAtThreshold: 3,
  topNMonths: 2,
};

const ebirdTaxonomy = parseRawEbirdTaxonomy(rawEbirdTaxonomy);

describe('buildYearlyRoadmap', () => {
  it('throws when the minimumFrequencyThreshold option is NaN', () => {
    expect(() =>
      buildYearlyRoadmap(EXAMPLE_VALID_BARCHART, ebirdTaxonomy, {
        ...EXAMPLE_VALID_OPTIONS,
        minimumFrequencyThreshold: NaN,
      }),
    ).toThrow();
  });

  it('throws when the minimumFrequencyThreshold option is less than 0 or is greater than 1', () => {
    expect(() =>
      buildYearlyRoadmap(EXAMPLE_VALID_BARCHART, ebirdTaxonomy, {
        ...EXAMPLE_VALID_OPTIONS,
        minimumFrequencyThreshold: -0.01,
      }),
    ).toThrow();

    expect(() =>
      buildYearlyRoadmap(EXAMPLE_VALID_BARCHART, ebirdTaxonomy, {
        ...EXAMPLE_VALID_OPTIONS,
        minimumFrequencyThreshold: 1.01,
      }),
    ).toThrow();
  });

  it('throws when the minimumWeeksPerMonthAtThreshold option is NaN', () => {
    expect(() =>
      buildYearlyRoadmap(EXAMPLE_VALID_BARCHART, ebirdTaxonomy, {
        ...EXAMPLE_VALID_OPTIONS,
        minimumWeeksPerMonthAtThreshold: NaN,
      }),
    ).toThrow();
  });

  it('throws when the minimumWeeksPerMonthAtThreshold option is not an integer', () => {
    expect(() =>
      buildYearlyRoadmap(EXAMPLE_VALID_BARCHART, ebirdTaxonomy, {
        ...EXAMPLE_VALID_OPTIONS,
        minimumWeeksPerMonthAtThreshold: 1.5,
      }),
    ).toThrow();
  });

  it('throws when the minimumWeeksPerMonthAtThreshold option is less than 1 or greater than 4', () => {
    expect(() =>
      buildYearlyRoadmap(EXAMPLE_VALID_BARCHART, ebirdTaxonomy, {
        ...EXAMPLE_VALID_OPTIONS,
        minimumWeeksPerMonthAtThreshold: 0,
      }),
    ).toThrow();

    expect(() =>
      buildYearlyRoadmap(EXAMPLE_VALID_BARCHART, ebirdTaxonomy, {
        ...EXAMPLE_VALID_OPTIONS,
        minimumWeeksPerMonthAtThreshold: 5,
      }),
    ).toThrow();
  });

  it('throws when the topNMonths option is NaN', () => {
    expect(() =>
      buildYearlyRoadmap(EXAMPLE_VALID_BARCHART, ebirdTaxonomy, {
        ...EXAMPLE_VALID_OPTIONS,
        topNMonths: NaN,
      }),
    ).toThrow();
  });

  it('throws when the topNMonths option is not an integer', () => {
    expect(() =>
      buildYearlyRoadmap(EXAMPLE_VALID_BARCHART, ebirdTaxonomy, {
        ...EXAMPLE_VALID_OPTIONS,
        topNMonths: 1.5,
      }),
    ).toThrow();
  });

  it('throws when the topNMonths option is less than 1 or greater than 12', () => {
    expect(() =>
      buildYearlyRoadmap(EXAMPLE_VALID_BARCHART, ebirdTaxonomy, {
        ...EXAMPLE_VALID_OPTIONS,
        topNMonths: 0,
      }),
    ).toThrow();

    expect(() =>
      buildYearlyRoadmap(EXAMPLE_VALID_BARCHART, ebirdTaxonomy, {
        ...EXAMPLE_VALID_OPTIONS,
        topNMonths: 13,
      }),
    ).toThrow();
  });

  it('matches snapshot', () => {
    expect(
      buildYearlyRoadmap(
        EXAMPLE_VALID_BARCHART,
        ebirdTaxonomy,
        EXAMPLE_VALID_OPTIONS,
      ),
    ).toMatchSnapshot();

    expect(
      buildYearlyRoadmap(EXAMPLE_VALID_BARCHART, ebirdTaxonomy, {
        ...EXAMPLE_VALID_OPTIONS,
        minimumFrequencyThreshold: 0.01,
        minimumWeeksPerMonthAtThreshold: 1,
      }),
    ).toMatchSnapshot();

    expect(
      buildYearlyRoadmap(EXAMPLE_VALID_BARCHART, ebirdTaxonomy, {
        ...EXAMPLE_VALID_OPTIONS,
        minimumFrequencyThreshold: 0.1,
        minimumWeeksPerMonthAtThreshold: 4,
      }),
    ).toMatchSnapshot();

    expect(
      buildYearlyRoadmap(EXAMPLE_VALID_BARCHART, ebirdTaxonomy, {
        ...EXAMPLE_VALID_OPTIONS,
        excludedSpecies: new Set(['Canada Goose', 'Mallard']),
      }),
    ).toMatchSnapshot();
  });
});
