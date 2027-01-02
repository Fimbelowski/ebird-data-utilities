import { buildSpeciesCommonNameToCellAddresses } from '../buildSpeciesCommonNameToCellAddresses';
import { exampleErieCountyYearlyRoadmap } from '../../../__testData__/yearlyRoadmaps';

export const exampleSpeciesCommonNameToCellAddresses =
  buildSpeciesCommonNameToCellAddresses(
    exampleErieCountyYearlyRoadmap.monthlyBreakdown,
  );
