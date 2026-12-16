import { useEffect, useMemo } from 'react';

import buildYearlyRoadmap from '../../YearlyRoadmap/buildYearlyRoadmap';
import pluralize from '../../pluralize';
import useBoundStore from '../../store/useBoundStore';
import useEbirdTaxonomy from '../../EbirdTaxonomy/useEbirdTaxonomy';

export default function useYearlyRoadmap() {
  const barchart = useBoundStore((state) => state.barchart);
  const excludedSpecies = useBoundStore((state) => state.excludedSpecies);
  const minimumFrequencyThreshold = useBoundStore(
    (state) => state.minimumFrequencyThreshold,
  );
  const minimumWeeksPerMonthAtOrAboveThreshold = useBoundStore(
    (state) => state.minimumWeeksAtOrAboveThreshold,
  );
  const showRankIndicators = useBoundStore((state) => state.showRankIndicators);
  const topNMonths = useBoundStore((state) => state.topNMonths);
  const updateYearlyRoadmap = useBoundStore(
    (state) => state.updateYearlyRoadmap,
  );
  const yearlyRoadmap = useBoundStore((state) => state.yearlyRoadmap);

  const { ebirdTaxonomy } = useEbirdTaxonomy();

  const legendFewerThanTopNMonthsDescription = `(!) = Species has fewer than "Top N Months" (${topNMonths}) qualifying ${pluralize('month', 'months', topNMonths)}`;
  const numTotalRows = useMemo(() => {
    return (
      yearlyRoadmap?.monthlyBreakdown.reduce(
        (currentNumTotalRows, currentMonthlyBreakdown) =>
          Math.max(currentNumTotalRows, currentMonthlyBreakdown.length),
        0,
      ) ?? 0
    );
  }, [yearlyRoadmap]);

  // Update the yearly roadmap any time relevant parameters change
  useEffect(() => {
    if (barchart === null) {
      return;
    }

    console.count();

    updateYearlyRoadmap(
      buildYearlyRoadmap({
        barchart,
        ebirdTaxonomy,
        excludedSpeciesCommonNames: excludedSpecies,
        minimumFrequencyThreshold,
        minimumWeeksPerMonthAtOrAboveThreshold,
        topNMonths,
      }),
    );
  }, [
    barchart,
    ebirdTaxonomy,
    excludedSpecies,
    minimumFrequencyThreshold,
    minimumWeeksPerMonthAtOrAboveThreshold,
    topNMonths,
  ]);

  function getSpeciesMonthRank(speciesCommonName: string, monthIndex: number) {
    const monthIndexToMonthRank =
      yearlyRoadmap!.speciesCommonNameToMonthIndexToMonthRank.get(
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

  function getSpeciesNumAcceptableMonths(speciesCommonName: string) {
    const monthIndexToMonthRank =
      yearlyRoadmap!.speciesCommonNameToMonthIndexToMonthRank.get(
        speciesCommonName,
      );

    if (monthIndexToMonthRank === undefined) {
      throw new Error(
        `Species "${speciesCommonName}" not found when looking for month rank.`,
      );
    }

    return monthIndexToMonthRank.size;
  }

  return {
    excludedSpecies,
    getSpeciesMonthRank,
    getSpeciesNumAcceptableMonths,
    legendFewerThanTopNMonthsDescription,
    minimumFrequencyThreshold,
    minimumWeeksPerMonthAtOrAboveThreshold,
    numTotalRows,
    showRankIndicators,
    topNMonths,
    yearlyRoadmap,
  };
}
