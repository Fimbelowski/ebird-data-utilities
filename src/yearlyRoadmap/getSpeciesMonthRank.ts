import type { YearlyRoadmap } from '../YearlyRoadmapNew/components/YearlyRoadmap/types';

export function getSpeciesMonthRank(
  yearlyRoadmap: YearlyRoadmap,
  speciesCommonName: string,
  monthIndex: number,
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

  const monthRank = monthIndexToMonthRank.get(monthIndex);

  if (monthRank === undefined) {
    throw new Error(
      `Month with index ${monthIndex} not found for species "${speciesCommonName}".`,
    );
  }

  return monthRank;
}
