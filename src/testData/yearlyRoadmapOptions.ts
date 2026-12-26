import type { Arguments as YearlyRoadmapArguments } from '../components/YearlyRoadmap/buildYearlyRoadmap';
import { ebirdTaxonomy } from './ebirdTaxonomy';

type YearlyRoadmapArgumentsMinusBarchart = Omit<
  YearlyRoadmapArguments,
  'barchart'
>;

export const exampleLocationCode = 'US-NY-029';

export const exampleExcludedSpeciesCommonNames = new Set(['Graylag Goose']);

export const exampleMinimumFrequencyThreshold = 0.05;

export const exampleNumMinimumWeeksPerMonthAtOrAboveThreshold = 3;

export const exampleTopNMonths = 2;

export const exampleYearlyRoadmapArgumentsMinusBarchart: YearlyRoadmapArgumentsMinusBarchart =
  {
    ebirdTaxonomy,
    excludedSpeciesCommonNames: exampleExcludedSpeciesCommonNames,
    minimumFrequencyThreshold: exampleMinimumFrequencyThreshold,
    minimumWeeksPerMonthAtOrAboveThreshold:
      exampleNumMinimumWeeksPerMonthAtOrAboveThreshold,
    topNMonths: exampleTopNMonths,
  };
