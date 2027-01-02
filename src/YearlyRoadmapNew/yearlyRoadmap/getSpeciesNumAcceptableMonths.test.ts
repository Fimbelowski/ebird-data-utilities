import { describe, expect, it } from 'vitest';

import { exampleErieCountyYearlyRoadmap } from '../../YearlyRoadmapNew/__testData__/yearlyRoadmaps';
import { getSpeciesNumAcceptableMonths } from '../../YearlyRoadmapNew/yearlyRoadmap/getSpeciesNumAcceptableMonths';

describe('getSpeciesNumAcceptableMonths', () => {
  it('returns the correct number of acceptable months', () => {
    expect(
      getSpeciesNumAcceptableMonths(exampleErieCountyYearlyRoadmap, 'Mallard'),
    ).toBe(2);

    expect(
      getSpeciesNumAcceptableMonths(
        exampleErieCountyYearlyRoadmap,
        'Common Loon',
      ),
    ).toBe(1);
  });

  it('throws when passed a species not present in the given roadmap', () => {
    expect(() =>
      getSpeciesNumAcceptableMonths(
        exampleErieCountyYearlyRoadmap,
        'Arctic Skua',
      ),
    ).toThrow();
  });
});
