import { buildSpeciesCommonNameToCellAddresses } from '../../buildSpeciesCommonNameToCellAddresses';
import { exampleErieCountyYearlyRoadmap } from '../../../../testData/yearlyRoadmaps';

export const exampleSpeciesCommonNameToCellAddresses =
  buildSpeciesCommonNameToCellAddresses(
    exampleErieCountyYearlyRoadmap.monthlyBreakdown,
  );
