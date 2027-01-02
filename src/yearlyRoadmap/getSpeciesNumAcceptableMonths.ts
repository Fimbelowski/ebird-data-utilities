import type { YearlyRoadmap } from '../YearlyRoadmapNew/components/YearlyRoadmap/types';

export function getSpeciesNumAcceptableMonths(
  yearlyRoadmap: YearlyRoadmap,
  speciesCommonName: string,
) {
  const monthIndexToMonthRank =
    yearlyRoadmap.speciesCommonNameToMonthIndexToMonthRank.get(
      speciesCommonName,
    );

  if (monthIndexToMonthRank === undefined) {
    throw new Error(
      `Species "${speciesCommonName}" not found when looking for month rank.`,
    );
  }

  return monthIndexToMonthRank.size;
}
