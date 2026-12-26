import type { YearlyRoadmap } from '../components/YearlyRoadmap/types';

export default function getSpeciesNumAcceptableMonths(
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
