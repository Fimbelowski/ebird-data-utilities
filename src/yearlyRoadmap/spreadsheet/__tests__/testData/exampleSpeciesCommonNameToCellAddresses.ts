import { buildSpeciesCommonNameToCellAddresses } from '../../buildSpeciesCommonNameToCellAddresses';
import { exampleErieCountyYearlyRoadmap } from '../../../../YearlyRoadmapNew/__testData__/yearlyRoadmaps';

export const exampleSpeciesCommonNameToCellAddresses =
  buildSpeciesCommonNameToCellAddresses(
    exampleErieCountyYearlyRoadmap.monthlyBreakdown,
  );
