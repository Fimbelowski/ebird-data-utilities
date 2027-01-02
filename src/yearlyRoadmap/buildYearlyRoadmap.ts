import type { Barchart } from '../YearlyRoadmapNew/parseBarchart/types';
import type { EbirdTaxonomy } from '../YearlyRoadmapNew/EbirdTaxonomy/EbirdTaxonomy';
import { frequenciesComparator } from './frequenciesComparator';
import { isBoundedNumberOrThrow } from '../YearlyRoadmapNew/inputValidators/isBoundedNumberOrThrow';
import { isNotNanOrThrow } from '../YearlyRoadmapNew/inputValidators/isNotNanOrThrow';
import { isSafeIntegerOrThrow } from '../YearlyRoadmapNew/inputValidators/isSafeIntegerOrThrow';
import { isValidBarchartOrThrow } from '../YearlyRoadmapNew/inputValidators/isValidBarchartOrThrow';
import type {
  MonthlySpeciesData,
  YearlyRoadmap,
} from '../YearlyRoadmapNew/components/YearlyRoadmap/types';
import { NUM_MONTHS_PER_YEAR, NUM_WEEKS_PER_MONTH } from '../constants';

export interface Arguments {
  barchart: Barchart;
  ebirdTaxonomy: EbirdTaxonomy;
  excludedSpeciesCommonNames: Set<string>;
  minimumFrequencyThreshold: number;
  minimumWeeksPerMonthAtOrAboveThreshold: number;
  topNMonths: number;
}

export function buildYearlyRoadmap({
  barchart,
  ebirdTaxonomy,
  excludedSpeciesCommonNames,
  minimumFrequencyThreshold,
  minimumWeeksPerMonthAtOrAboveThreshold,
  topNMonths,
}: Arguments) {
  isValidBarchartOrThrow(barchart);

  const minimumFrequencyThresholdAsFloat = minimumFrequencyThreshold;

  isNotNanOrThrow(minimumFrequencyThresholdAsFloat);
  isBoundedNumberOrThrow(minimumFrequencyThresholdAsFloat, 0, 1);

  isNotNanOrThrow(minimumWeeksPerMonthAtOrAboveThreshold);
  isSafeIntegerOrThrow(minimumWeeksPerMonthAtOrAboveThreshold);
  isBoundedNumberOrThrow(minimumWeeksPerMonthAtOrAboveThreshold, 1, 4);

  isNotNanOrThrow(topNMonths);
  isSafeIntegerOrThrow(topNMonths);
  isBoundedNumberOrThrow(topNMonths, 1, 12);

  const newYearlyRoadmap: YearlyRoadmap = {
    acceptableSpeciesCommonNames: new Set(),
    monthlyBreakdown: [[], [], [], [], [], [], [], [], [], [], [], []],
    speciesCommonNameToMonthIndexToMonthRank: new Map(),
  };

  barchart.taxonToFrequencies.forEach((frequencies, taxon) => {
    const ebirdTaxon = ebirdTaxonomy.getTaxon(taxon);

    if (ebirdTaxon === undefined) {
      throw new Error(`Unrecognized taxon ${taxon}.`);
    }

    // Only species taxa are valid for a roadmap
    if (ebirdTaxon.category !== 'species') {
      return;
    }

    // Ignore excluded species
    if (excludedSpeciesCommonNames.has(ebirdTaxon.commonName)) {
      return;
    }

    const monthsMeetingCriteria: MonthlySpeciesData[] = [];

    // For every month in the year, determine if that month meets the criteria for an acceptable target.
    // If so, add that month to monthsMeetingCriteria, which is sorted based on cumulativeFrequency.
    for (let i = 0; i < NUM_MONTHS_PER_YEAR; i++) {
      const left = i * NUM_WEEKS_PER_MONTH;
      const right = left + NUM_WEEKS_PER_MONTH;

      const currentMonthFrequencies = frequencies.slice(left, right);

      let numWeeksAtOrAboveThreshold = 0;

      currentMonthFrequencies.forEach((frequency) => {
        if (frequency >= minimumFrequencyThresholdAsFloat) {
          numWeeksAtOrAboveThreshold++;
        }
      });

      if (
        numWeeksAtOrAboveThreshold >= minimumWeeksPerMonthAtOrAboveThreshold
      ) {
        newYearlyRoadmap.acceptableSpeciesCommonNames.add(taxon);

        const currentMonthData: MonthlySpeciesData = {
          frequencies: currentMonthFrequencies,
          monthIndex: i,
          species: taxon,
        };

        monthsMeetingCriteria.push(currentMonthData);
      }
    }

    monthsMeetingCriteria.sort((a, b) =>
      frequenciesComparator(a.frequencies, b.frequencies),
    );

    // If there are any months that meet the criteria, add the species and frequencies to the appropriate monthly bucket.
    if (monthsMeetingCriteria.length > 0) {
      monthsMeetingCriteria
        .slice(0, topNMonths)
        .forEach(({ frequencies, monthIndex }, monthMeetingCriteriaIndex) => {
          newYearlyRoadmap.monthlyBreakdown[monthIndex].push({
            frequencies,
            monthIndex,
            species: taxon,
          });

          const monthRank = monthMeetingCriteriaIndex + 1;

          const { speciesCommonNameToMonthIndexToMonthRank } = newYearlyRoadmap;

          const monthIndexToMonthRank =
            speciesCommonNameToMonthIndexToMonthRank.has(taxon)
              ? speciesCommonNameToMonthIndexToMonthRank.get(taxon)!
              : new Map([[monthIndex, monthRank]]);

          monthIndexToMonthRank.set(monthIndex, monthRank);
          speciesCommonNameToMonthIndexToMonthRank.set(
            taxon,
            monthIndexToMonthRank,
          );
        });
    }
  });

  newYearlyRoadmap.monthlyBreakdown.forEach((month) => {
    month.sort((a, b) => frequenciesComparator(a.frequencies, b.frequencies));
  });

  return newYearlyRoadmap;
}
