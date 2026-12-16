import MonthlySpeciesData from './MonthlySpeciesData';
import { NUM_MONTHS_PER_YEAR, NUM_WEEKS_PER_MONTH } from '../../constants';
import useYearlyRoadmap from './useYearlyRoadmap';
import YearlyRoadmap from '../../YearlyRoadmap/YearlyRoadmap';

const COL_SPAN = NUM_WEEKS_PER_MONTH + 2;

const MONTHS: string[] = [];

for (let i = 0; i < NUM_MONTHS_PER_YEAR; i++) {
  MONTHS.push(YearlyRoadmap.getLocaleMonthNameLong(i));
}

export default function YearlyRoadmapTable() {
  const { legendFewerThanTopNMonthsDescription, numTotalRows, yearlyRoadmap } =
    useYearlyRoadmap();

  return (
    <figure>
      <figcaption>
        <ul>
          <li>{YearlyRoadmap.legendMonthRankDescription}</li>
          <li>{legendFewerThanTopNMonthsDescription}</li>
        </ul>
      </figcaption>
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
              <th key={`header_row${index}`} colSpan={NUM_WEEKS_PER_MONTH + 2}>
                {month}
              </th>
            ))}
          </tr>
          <tr>
            {Array(NUM_MONTHS_PER_YEAR * (NUM_WEEKS_PER_MONTH + 2))
              .fill(null)
              .map((_, index) => (
                <th key={`subcolumn_${index}`}>
                  {YearlyRoadmap.getWeekTitle(index, 2)}
                </th>
              ))}
          </tr>
        </thead>
        <tbody>
          {Array(numTotalRows)
            .fill(null)
            .map((_, rowIndex) => (
              <tr key={`row_${rowIndex}`}>
                {MONTHS.map((_, monthIndex) => (
                  <MonthlySpeciesData
                    key={`row_${rowIndex}_month_data_${monthIndex}`}
                    monthIndex={monthIndex}
                    monthlySpeciesData={
                      yearlyRoadmap!.monthlyBreakdown[monthIndex][rowIndex]
                    }
                  />
                ))}
              </tr>
            ))}
        </tbody>
      </table>
    </figure>
  );
}
