import { describe, expect, it } from 'vitest';

import { exampleErieCountyYearlyRoadmap } from '../../YearlyRoadmapNew/__testData__/yearlyRoadmaps';
import { getSpeciesMonthRank } from '../../YearlyRoadmapNew/yearlyRoadmap/getSpeciesMonthRank';

describe('getSpeciesMonthRank', () => {
  it('returns the correct month rank for a given species', () => {
    expect(
      getSpeciesMonthRank(
        exampleErieCountyYearlyRoadmap,
        'Common Goldeneye',
        0,
      ),
    ).toBe(1);

    expect(
      getSpeciesMonthRank(exampleErieCountyYearlyRoadmap, 'Canada Goose', 2),
    ).toBe(2);
  });

  it('throws when passed a species not present on the given yearly roadmap', () => {
    expect(() =>
      getSpeciesMonthRank(
        exampleErieCountyYearlyRoadmap,
        'Groove-billed Ani',
        0,
      ),
    ).toThrow();
  });
});
