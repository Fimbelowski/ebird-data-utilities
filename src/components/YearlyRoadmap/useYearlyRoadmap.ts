import type { Row, SheetData } from 'write-excel-file/browser';
import { useEffect, useMemo } from 'react';
import writeXlsxFile from 'write-excel-file/browser';

import buildYearlyRoadmap from '../../YearlyRoadmap/buildYearlyRoadmap';
import getOrdinalNumber from '../../getOrdinalNumber/getOrdinalNumber';
import type { MonthlySpeciesData } from '../../YearlyRoadmap/types';
import { NUM_MONTHS_PER_YEAR, NUM_WEEKS_PER_MONTH } from '../../constants';
import pluralize from '../../pluralize';
import useBoundStore from '../../store/useBoundStore';
import useEbirdTaxonomy from '../../EbirdTaxonomy/useEbirdTaxonomy';

const LEGEND_TEXT_COLUMN_SPAN = 7;

const PLACEHOLDER_MONTHLY_SPECIES_DATA: MonthlySpeciesData = {
  frequencies: [],
  monthIndex: 0,
  species: '',
};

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
  const legendMonthRankDescription =
    '(1st), (2nd), (3rd), etc = The rank of that month for the given species';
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

  function buildSheetData() {
    const sheetData: SheetData = [];

    const numTotalSpeciesRow: Row = [
      { fontWeight: 'bold', value: 'Total Number of Species' },
      yearlyRoadmap!.acceptableSpeciesCommonNames.size,
    ];

    sheetData.push(numTotalSpeciesRow);

    // Add an empty row
    sheetData.push([]);

    // Add two rows for legend content
    sheetData.push([
      {
        columnSpan: LEGEND_TEXT_COLUMN_SPAN,
        value: legendMonthRankDescription,
      },
    ]);
    sheetData.push([
      {
        columnSpan: LEGEND_TEXT_COLUMN_SPAN,
        value: legendFewerThanTopNMonthsDescription,
      },
    ]);

    const monthTitlesRow: Row = [];

    for (let i = 0; i < NUM_MONTHS_PER_YEAR; i++) {
      monthTitlesRow.push(
        {
          align: 'center',
          columnSpan: NUM_WEEKS_PER_MONTH + 1,
          fontWeight: 'bold',
          value: getLocaleMonthNameLong(i),
        },
        null,
        null,
        null,
        null,
      );
    }

    sheetData.push(monthTitlesRow);

    const weekTitlesRow: Row = [];

    for (let i = 0; i < NUM_MONTHS_PER_YEAR * (NUM_WEEKS_PER_MONTH + 1); i++) {
      weekTitlesRow.push({
        align: 'center',
        fontWeight: 'bold',
        value: getWeekTitle(i, 1),
      });
    }

    sheetData.push(weekTitlesRow);

    for (let i = 0; i < numTotalRows; i++) {
      const speciesRow: Row = [];

      for (let j = 0; j < NUM_MONTHS_PER_YEAR; j++) {
        const { frequencies, species } =
          yearlyRoadmap!.monthlyBreakdown[j][i] ??
          PLACEHOLDER_MONTHLY_SPECIES_DATA;

        let cellValue = species;

        if (species !== '' && showRankIndicators && topNMonths > 1) {
          cellValue = `${cellValue} (${getOrdinalNumber(getSpeciesMonthRank(species, j))})`;

          const numAcceptableMonths = getSpeciesNumAcceptableMonths(species);

          if (numAcceptableMonths < topNMonths) {
            cellValue = `${cellValue} (!)`;
          }
        }

        speciesRow.push({
          value: cellValue,
        });

        for (let k = 0; k < NUM_WEEKS_PER_MONTH; k++) {
          const frequency = frequencies[k];

          speciesRow.push({
            format: frequency === undefined ? undefined : '0.0%',
            value: frequencies[k],
          });
        }
      }

      sheetData.push(speciesRow);
    }

    return sheetData;
  }

  function getLocaleMonthNameLong(monthIndex: number) {
    return new Date(0, monthIndex).toLocaleString('default', { month: 'long' });
  }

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

  function getWeekTitle(columnIndex: number, numSkippedColumns: number) {
    const numColumnsPerMonth = NUM_WEEKS_PER_MONTH + numSkippedColumns;

    const remainder = columnIndex % numColumnsPerMonth;

    if (remainder < numSkippedColumns) {
      return '';
    }

    const weekNumber = remainder - numSkippedColumns + 1;

    return `W${weekNumber}`;
  }

  function toXlsx() {
    const sheetData = buildSheetData();

    writeXlsxFile(sheetData, undefined, {
      features: [],
    }).toFile('Yearly Roadmap.xlsx');
  }

  return {
    excludedSpecies,
    getLocaleMonthNameLong,
    getWeekTitle,
    getSpeciesMonthRank,
    getSpeciesNumAcceptableMonths,
    legendFewerThanTopNMonthsDescription,
    legendMonthRankDescription,
    minimumFrequencyThreshold,
    minimumWeeksPerMonthAtOrAboveThreshold,
    numTotalRows,
    showRankIndicators,
    topNMonths,
    toXlsx,
    yearlyRoadmap,
  };
}
