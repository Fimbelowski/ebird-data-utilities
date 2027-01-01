import { buildSpeciesCommonNameToRelationshipId } from '../../buildSpeciesCommonNameToRelationshipId';
import { exampleErieCountyYearlyRoadmap } from '../../../../testData/yearlyRoadmaps';

export const exampleSpeciesCommonNameToRelationshipId =
  buildSpeciesCommonNameToRelationshipId(
    exampleErieCountyYearlyRoadmap.acceptableSpeciesCommonNames,
  );
