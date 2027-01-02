import { describe, expect, it } from 'vitest';

import { buildSpeciesCommonNameToCellAddresses } from './buildSpeciesCommonNameToCellAddresses';
import { exampleErieCountyYearlyRoadmap } from '../../__testData__/yearlyRoadmaps';

describe('buildSpeciesCommonNameToCellAddresses', () => {
  it('matches snapshots', () => {
    const speciesCommonNameToCellAddresses =
      buildSpeciesCommonNameToCellAddresses(
        exampleErieCountyYearlyRoadmap.monthlyBreakdown,
      );

    expect(speciesCommonNameToCellAddresses).toMatchSnapshot();
  });
});
