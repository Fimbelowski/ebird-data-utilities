import { buildSpeciesCommonNameToRelationshipId } from '../buildSpeciesCommonNameToRelationshipId';
import { exampleErieCountyYearlyRoadmap } from '../../../__testData__/yearlyRoadmaps';

export const exampleSpeciesCommonNameToRelationshipId =
  buildSpeciesCommonNameToRelationshipId(
    exampleErieCountyYearlyRoadmap.acceptableSpeciesCommonNames,
  );
