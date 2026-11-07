import MonthlySpeciesData from './MonthlySpeciesData';
import { NUM_MONTHS_PER_YEAR, NUM_WEEKS_PER_MONTH } from '../../constants';
import type { YearlyRoadmap } from '../../buildYearlyRoadmap/types';

const COL_SPAN = NUM_WEEKS_PER_MONTH + 2;

interface Props {
  yearlyRoadmap: YearlyRoadmap;
}

const MONTHS: string[] = [];

for (let i = 0; i < NUM_MONTHS_PER_YEAR; i++) {
  MONTHS.push(new Date(0, i).toLocaleString('default', { month: 'long' }));
}

export default function YearlyRoadmapTable({ yearlyRoadmap }: Props) {
  const numRows = yearlyRoadmap.monthlyBreakdown.reduce(
    (previousMax, currentMonth) => Math.max(previousMax, currentMonth.length),
    0,
  );

  function getSubcolumnTitle(subcolumnIndex: number) {
    const remainder = subcolumnIndex % COL_SPAN;

    if (remainder === 0 || remainder === 1) {
      return undefined;
    }

    return `W${remainder - 1}`;
  }

  return (
    <table>
      <colgroup span={NUM_MONTHS_PER_YEAR}>
        {Array(NUM_WEEKS_PER_MONTH + 1)
          .fill(null)
          .map((_, colIndex) => (
            <col key={`col_${colIndex}`} span={COL_SPAN} />
          ))}
      </colgroup>
      <thead>
        <tr>
          {MONTHS.map((month, index) => (
            <th key={`header_row${index}`} colSpan={NUM_WEEKS_PER_MONTH + 1}>
              {month}
            </th>
          ))}
        </tr>
        <tr>
          {Array(NUM_MONTHS_PER_YEAR * (NUM_WEEKS_PER_MONTH + 1))
            .fill(null)
            .map((_, index) => (
              <th key={`subcolumn_${index}`}>{getSubcolumnTitle(index)}</th>
            ))}
        </tr>
      </thead>
      <tbody>
        {Array(numRows)
          .fill(null)
          .map((_, rowIndex) => (
            <tr key={`row_${rowIndex}`}>
              {MONTHS.map((_, monthIndex) => (
                <MonthlySpeciesData
                  key={`row_${rowIndex}_month_data_${monthIndex}`}
                  monthIndex={monthIndex}
                  monthlySpeciesData={
                    yearlyRoadmap.monthlyBreakdown[monthIndex][rowIndex]
                  }
                />
              ))}
            </tr>
          ))}
      </tbody>
    </table>
  );
}
