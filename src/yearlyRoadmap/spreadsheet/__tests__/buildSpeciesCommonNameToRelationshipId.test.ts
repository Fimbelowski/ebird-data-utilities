import { describe, expect, it } from 'vitest';

import { buildSpeciesCommonNameToRelationshipId } from '../buildSpeciesCommonNameToRelationshipId';
import { exampleErieCountyYearlyRoadmap } from '../../../testData/yearlyRoadmaps';
import { exampleNewYorkStateYearlyRoadmap } from '../../../testData/yearlyRoadmaps';
import { exampleSuffolkCountyYearlyRoadmap } from '../../../testData/yearlyRoadmaps';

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
