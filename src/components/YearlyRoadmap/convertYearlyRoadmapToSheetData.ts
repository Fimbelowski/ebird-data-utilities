import getLocaleMonthNameLong from './getLocaleMonthNameLong';
import getWeekTitle from './getWeekTitle';
import { NUM_MONTHS_PER_YEAR, NUM_WEEKS_PER_MONTH } from '../../constants';
import type { Row, SheetData } from 'write-excel-file/browser';
import YearlyRoadmap, {
  type MonthlySpeciesData,
} from '../../buildYearlyRoadmap/YearlyRoadmap';

const PLACEHOLDER_MONTHLY_SPECIES_DATA: MonthlySpeciesData = {
  frequencies: [],
  monthIndex: 0,
  species: '',
};

export default function convertYearlyRoadmapToSheetData(
  yearlyRoadmap: YearlyRoadmap,
): SheetData {
  const sheetData: SheetData = [];

  const numTotalSpeciesRow: Row = [
    { fontWeight: 'bold', value: 'Total Number of Species' },
    yearlyRoadmap.numTotalSpecies,
  ];

  sheetData.push(numTotalSpeciesRow);
  // Add an empty row
  sheetData.push([]);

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
      value: getWeekTitle(i, 5),
    });
  }

  sheetData.push(weekTitlesRow);

  for (let i = 0; i < yearlyRoadmap.numTotalRows; i++) {
    const speciesRow: Row = [];

    for (let j = 0; j < NUM_MONTHS_PER_YEAR; j++) {
      const { frequencies, species } =
        yearlyRoadmap.monthlyBreakdown[j][i] ??
        PLACEHOLDER_MONTHLY_SPECIES_DATA;

      speciesRow.push({ value: species });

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
