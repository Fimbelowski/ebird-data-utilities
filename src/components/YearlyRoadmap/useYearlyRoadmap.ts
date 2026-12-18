import { useEffect } from 'react';
import writeXlsxFile from 'write-excel-file/browser';

import buildSheetData from './buildSheetData';
import buildYearlyRoadmap from './buildYearlyRoadmap';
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

  // Update the yearly roadmap any time relevant parameters change
  useEffect(() => {
    if (barchart === null) {
      return;
    }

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

  function toXlsx() {
    if (yearlyRoadmap === null) {
      return;
    }

    const sheetData = buildSheetData(
      yearlyRoadmap,
      topNMonths,
      showRankIndicators,
    );

    writeXlsxFile(sheetData, undefined, {
      features: [],
    }).toFile('Yearly Roadmap.xlsx');
  }

  return {
    excludedSpecies,
    minimumFrequencyThreshold,
    minimumWeeksPerMonthAtOrAboveThreshold,
    showRankIndicators,
    topNMonths,
    toXlsx,
    yearlyRoadmap,
  };
}
