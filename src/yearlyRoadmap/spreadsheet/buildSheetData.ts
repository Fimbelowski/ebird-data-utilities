import type { Cell, Row, SheetData } from 'write-excel-file/browser';

import getLegendFewerThanTopNMonthsDescription from '../getLegendFewerThanTopNMonthsDescription';
import getLocaleMonthNameLong from '../getLocaleMonthNameLong';
import getNumTotalRows from '../getNumTotalRows';
import getOrdinalNumber from '../../getOrdinalNumber/getOrdinalNumber';
import getSpeciesMonthRank from '../getSpeciesMonthRank';
import getSpeciesNumAcceptableMonths from '../getSpeciesNumAcceptableMonths';
import getWeekTitle from '../getWeekTitle';
import { legendMonthRankDescription } from '../../components/YearlyRoadmap/constants';
import type {
  MonthlySpeciesData,
  YearlyRoadmap,
} from '../../components/YearlyRoadmap/types';
import { NUM_MONTHS_PER_YEAR, NUM_WEEKS_PER_MONTH } from '../../constants';

const COLOR_LINK = '#0000EE';
const COLOR_OFF_WHITE = '#D9D9D9';
const COLOR_WHITE = '#FFFFFF';
const LEGEND_TEXT_COLUMN_SPAN = 7;

const PLACEHOLDER_MONTHLY_SPECIES_DATA: MonthlySpeciesData = {
  frequencies: [],
  monthIndex: 0,
  species: '',
};

export default function buildSheetData(
  yearlyRoadmap: YearlyRoadmap,
  topNMonths: number,
  showRankIndicators: boolean,
  makeSpeciesNamesLinks: boolean,
) {
  const sheetData: SheetData = [];

  const numTotalSpeciesRow: Row = [
    { fontWeight: 'bold', value: 'Total Number of Species' },
    yearlyRoadmap.acceptableSpeciesCommonNames.size,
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
      value: getLegendFewerThanTopNMonthsDescription(topNMonths),
    },
  ]);

  const monthTitlesRow: Row = [];

  for (let i = 0; i < NUM_MONTHS_PER_YEAR; i++) {
    monthTitlesRow.push(
      {
        align: 'center',
        backgroundColor: i % 2 === 0 ? COLOR_WHITE : COLOR_OFF_WHITE,
        bottomBorderStyle: 'thin',
        columnSpan: NUM_WEEKS_PER_MONTH + 1,
        fontWeight: 'bold',
        leftBorderStyle: 'thick',
        rightBorderStyle: 'thick',
        topBorderStyle: 'thick',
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

  for (let i = 0; i < NUM_MONTHS_PER_YEAR; i++) {
    for (let j = 0; j < NUM_WEEKS_PER_MONTH + 1; j++) {
      const isFirstWeekCell = j === 0;
      const isLastWeekCell = j === NUM_WEEKS_PER_MONTH;

      weekTitlesRow.push({
        align: 'center',
        backgroundColor: i % 2 === 0 ? COLOR_WHITE : COLOR_OFF_WHITE,
        borderStyle: 'thin',
        fontWeight: 'bold',
        leftBorderStyle: isFirstWeekCell ? 'thick' : undefined,
        rightBorderStyle: isLastWeekCell ? 'thick' : undefined,
        value: getWeekTitle(j, 1),
      });
    }
  }

  sheetData.push(weekTitlesRow);

  const numTotalRows = getNumTotalRows(yearlyRoadmap);

  for (let i = 0; i < numTotalRows; i++) {
    const speciesRow: Row = [];

    for (let j = 0; j < NUM_MONTHS_PER_YEAR; j++) {
      const isLastSpeciesCurrentMonth =
        yearlyRoadmap.monthlyBreakdown[j].length === i + 1;

      const { frequencies, species } =
        yearlyRoadmap.monthlyBreakdown[j][i] ??
        PLACEHOLDER_MONTHLY_SPECIES_DATA;

      const isSpeciesPresent = species !== '';

      const backgroundColor = j % 2 === 0 ? COLOR_WHITE : COLOR_OFF_WHITE;

      const cell: Cell = {
        backgroundColor: isSpeciesPresent ? backgroundColor : undefined,
        borderStyle: isSpeciesPresent ? 'thin' : undefined,
        bottomBorderStyle:
          isSpeciesPresent && isLastSpeciesCurrentMonth ? 'thick' : undefined,
        leftBorderStyle: isSpeciesPresent ? 'thick' : undefined,
        textColor: makeSpeciesNamesLinks ? COLOR_LINK : undefined,
      };

      let cellValue = species;

      if (species !== '' && showRankIndicators && topNMonths > 1) {
        cellValue = `${cellValue} (${getOrdinalNumber(getSpeciesMonthRank(yearlyRoadmap, species, j))})`;

        const numAcceptableMonths = getSpeciesNumAcceptableMonths(
          yearlyRoadmap,
          species,
        );

        if (numAcceptableMonths < topNMonths) {
          cellValue = `${cellValue} (!)`;
        }
      }

      speciesRow.push({
        ...cell,
        value: cellValue,
      });

      for (let k = 0; k < NUM_WEEKS_PER_MONTH; k++) {
        const isLastWeekCell = k === NUM_WEEKS_PER_MONTH - 1;

        const frequency = frequencies[k];

        speciesRow.push({
          backgroundColor: isSpeciesPresent ? backgroundColor : undefined,
          borderStyle: isSpeciesPresent ? 'thin' : undefined,
          bottomBorderStyle:
            isSpeciesPresent && isLastSpeciesCurrentMonth ? 'thick' : undefined,
          format: frequency === undefined ? undefined : '0.0%',
          rightBorderStyle:
            isSpeciesPresent && isLastWeekCell ? 'thick' : undefined,
          value: frequencies[k],
        });
      }
    }

    sheetData.push(speciesRow);
  }

  return sheetData;
}
