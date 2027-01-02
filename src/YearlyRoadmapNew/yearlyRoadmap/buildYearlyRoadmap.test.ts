import { describe, expect, it } from 'vitest';

import { buildYearlyRoadmap } from '../../YearlyRoadmapNew/yearlyRoadmap/buildYearlyRoadmap';
import {
  exampleErieCountyBarchart,
  exampleNewYorkStateBarchart,
  exampleSuffolkCountyBarchart,
} from '../../YearlyRoadmapNew/__testData__/barcharts/barcharts';
import { exampleYearlyRoadmapArgumentsMinusBarchart } from '../../YearlyRoadmapNew/__testData__/yearlyRoadmapOptions';

describe('buildYearlyRoadmap', () => {
  it('matches snapshots', () => {
    expect(
      buildYearlyRoadmap({
        ...exampleYearlyRoadmapArgumentsMinusBarchart,
        barchart: exampleErieCountyBarchart,
      }),
    ).toMatchSnapshot();

    expect(
      buildYearlyRoadmap({
        ...exampleYearlyRoadmapArgumentsMinusBarchart,
        barchart: exampleNewYorkStateBarchart,
      }),
    ).toMatchSnapshot();

    expect(
      buildYearlyRoadmap({
        ...exampleYearlyRoadmapArgumentsMinusBarchart,
        barchart: exampleSuffolkCountyBarchart,
      }),
    ).toMatchSnapshot();

    expect(
      buildYearlyRoadmap({
        ...exampleYearlyRoadmapArgumentsMinusBarchart,
        barchart: exampleErieCountyBarchart,
        minimumFrequencyThreshold: 0.01,
      }),
    ).toMatchSnapshot();

    expect(
      buildYearlyRoadmap({
        ...exampleYearlyRoadmapArgumentsMinusBarchart,
        barchart: exampleErieCountyBarchart,
        minimumWeeksPerMonthAtOrAboveThreshold: 1,
      }),
    ).toMatchSnapshot();

    expect(
      buildYearlyRoadmap({
        ...exampleYearlyRoadmapArgumentsMinusBarchart,
        barchart: exampleErieCountyBarchart,
        excludedSpeciesCommonNames: new Set(['Mallard']),
      }),
    ).toMatchSnapshot();
  });
});
