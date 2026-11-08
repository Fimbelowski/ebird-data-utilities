import type Barchart from '../parseBarchart/types';
import type { EbirdTaxonomy } from '../ebirdTaxonomy/types';
import frequenciesComparator from './frequenciesComparator';
import isBoundedNumberOrThrow from '../inputValidators/isBoundedNumberOrThrow/isBoundedNumberOrThrow';
import isNotNanOrThrow from '../inputValidators/isNotNanOrThrow/isNotNanOrThrow';
import isSafeIntegerOrThrow from '../inputValidators/isSafeIntegerOrThrow/isSafeIntegerOrThrow';
import isValidBarchartOrThrow from '../inputValidators/isValidBarchartOrThrow/isValidBarchartOrThrow';
import { NUM_MONTHS_PER_YEAR, NUM_WEEKS_PER_MONTH } from '../constants';
import type { YearlyRoadmap } from './types';

export interface Options {
  excludedSpecies: Set<string>;
  minimumFrequencyThreshold: number;
  minimumWeeksPerMonthAtThreshold: number;
  topNMonths: number;
}

interface MonthlyTaxonData {
  originalMonthIndex: number;
  frequencies: number[];
}

export default function buildYearlyRoadmap(
  barchart: Barchart,
  ebirdTaxonomy: EbirdTaxonomy,
  {
    excludedSpecies,
    minimumFrequencyThreshold,
    minimumWeeksPerMonthAtThreshold,
    topNMonths,
  }: Options,
): YearlyRoadmap {
  isValidBarchartOrThrow(barchart);

  isNotNanOrThrow(minimumFrequencyThreshold);
  isBoundedNumberOrThrow(minimumFrequencyThreshold, 0, 1);

  isNotNanOrThrow(minimumWeeksPerMonthAtThreshold);
  isSafeIntegerOrThrow(minimumWeeksPerMonthAtThreshold);
  isBoundedNumberOrThrow(minimumWeeksPerMonthAtThreshold, 1, 4);

  isNotNanOrThrow(topNMonths);
  isSafeIntegerOrThrow(topNMonths);
  isBoundedNumberOrThrow(topNMonths, 1, 12);

  const yearlyRoadmap: YearlyRoadmap = {
    numTotalRows: 0,
    numTotalSpecies: 0,
    monthlyBreakdown: [[], [], [], [], [], [], [], [], [], [], [], []],
    speciesCommonNameToMonthIndexToMonthRank: new Map(),
  };

  barchart.taxonToFrequencies.forEach((frequencies, taxon) => {
    const ebirdTaxon = ebirdTaxonomy.get(taxon);

    if (ebirdTaxon === undefined) {
      throw new Error(`Unrecognized taxon ${taxon}.`);
    }

    // Only species taxa are valid for a roadmap
    if (ebirdTaxon.category !== 'species') {
      return;
    }

    // Ignore excluded species
    if (excludedSpecies.has(ebirdTaxon.commonName)) {
      return;
    }

    const monthsMeetingCriteria: MonthlyTaxonData[] = [];

    // For every month in the year, determine if that month meets the criteria for an acceptable target.
    // If so, add that month to monthsMeetingCriteria, which is sorted based on cumulativeFrequency.
    for (let i = 0; i < NUM_MONTHS_PER_YEAR; i++) {
      const left = i * NUM_WEEKS_PER_MONTH;
      const right = left + NUM_WEEKS_PER_MONTH;

      const currentMonthFrequencies = frequencies.slice(left, right);

      let numWeeksAtOrAboveThreshold = 0;

      currentMonthFrequencies.forEach((frequency) => {
        if (frequency >= minimumFrequencyThreshold) {
          numWeeksAtOrAboveThreshold++;
        }
      });

      if (numWeeksAtOrAboveThreshold >= minimumWeeksPerMonthAtThreshold) {
        const currentMonthData: MonthlyTaxonData = {
          frequencies: currentMonthFrequencies,
          originalMonthIndex: i,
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
        .forEach(
          ({ frequencies, originalMonthIndex }, monthMeetingCriteriaIndex) => {
            yearlyRoadmap.monthlyBreakdown[originalMonthIndex].push({
              species: taxon,
              frequencies,
            });

            const monthRank = monthMeetingCriteriaIndex + 1;

            const { speciesCommonNameToMonthIndexToMonthRank } = yearlyRoadmap;

            const monthIndexToMonthRank =
              speciesCommonNameToMonthIndexToMonthRank.has(taxon)
                ? speciesCommonNameToMonthIndexToMonthRank.get(taxon)!
                : new Map([[originalMonthIndex, monthRank]]);

            monthIndexToMonthRank.set(originalMonthIndex, monthRank);
            speciesCommonNameToMonthIndexToMonthRank.set(
              taxon,
              monthIndexToMonthRank,
            );
          },
        );
    }
  });

  yearlyRoadmap.monthlyBreakdown.forEach((month) => {
    yearlyRoadmap.numTotalRows = Math.max(
      yearlyRoadmap.numTotalRows,
      month.length,
    );
    month.sort((a, b) => frequenciesComparator(a.frequencies, b.frequencies));
  });

  const allSpecies = new Set<string>();

  yearlyRoadmap.monthlyBreakdown.forEach((month) => {
    month.forEach(({ species }) => {
      allSpecies.add(species);
    });
  });

  yearlyRoadmap.numTotalSpecies = allSpecies.size;

  return yearlyRoadmap;
}
