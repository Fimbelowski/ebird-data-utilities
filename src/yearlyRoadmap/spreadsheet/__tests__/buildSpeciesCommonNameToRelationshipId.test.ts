import { describe, expect, it } from 'vitest';

import { buildSpeciesCommonNameToRelationshipId } from '../buildSpeciesCommonNameToRelationshipId';
import {
  exampleErieCountyYearlyRoadmap,
  exampleNewYorkStateYearlyRoadmap,
  exampleSuffolkCountyYearlyRoadmap,
} from '../../../YearlyRoadmapNew/__testData__/yearlyRoadmaps';

describe('buildSpeciesCommonNameToRelationshipId', () => {
  it('matches snapshots', () => {
    expect(
      buildSpeciesCommonNameToRelationshipId(
        exampleErieCountyYearlyRoadmap.acceptableSpeciesCommonNames,
      ),
    ).toMatchSnapshot();

    expect(
      buildSpeciesCommonNameToRelationshipId(
        exampleNewYorkStateYearlyRoadmap.acceptableSpeciesCommonNames,
      ),
    ).toMatchSnapshot();

    expect(
      buildSpeciesCommonNameToRelationshipId(
        exampleSuffolkCountyYearlyRoadmap.acceptableSpeciesCommonNames,
      ),
    ).toMatchSnapshot();
  });
});
