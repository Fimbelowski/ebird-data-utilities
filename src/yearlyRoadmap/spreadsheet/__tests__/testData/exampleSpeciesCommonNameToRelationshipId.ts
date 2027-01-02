import { buildSpeciesCommonNameToRelationshipId } from '../../buildSpeciesCommonNameToRelationshipId';
import { exampleErieCountyYearlyRoadmap } from '../../../../YearlyRoadmapNew/__testData__/yearlyRoadmaps';

export const exampleSpeciesCommonNameToRelationshipId =
  buildSpeciesCommonNameToRelationshipId(
    exampleErieCountyYearlyRoadmap.acceptableSpeciesCommonNames,
  );
