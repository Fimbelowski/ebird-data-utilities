import getLegendFewerThanTopNMonthsText from './getLegendFewerThanTopNMonthsText';
import getLocaleMonthNameLong from './getLocaleMonthNameLong';
import getWeekTitle from './getWeekTitle';
import { LEGEND_MONTH_RANK } from './STRINGS';
import MonthlySpeciesData from './MonthlySpeciesData';
import { NUM_MONTHS_PER_YEAR, NUM_WEEKS_PER_MONTH } from '../../constants';
import useBoundStore from '../../store/useBoundStore';
import YearlyRoadmap from '../../YearlyRoadmap/YearlyRoadmap';

const COL_SPAN = NUM_WEEKS_PER_MONTH + 2;

interface Props {
  yearlyRoadmap: YearlyRoadmap;
}

const MONTHS: string[] = [];

for (let i = 0; i < NUM_MONTHS_PER_YEAR; i++) {
  MONTHS.push(getLocaleMonthNameLong(i));
}

export default function YearlyRoadmapTable({ yearlyRoadmap }: Props) {
  const topNMonths = useBoundStore((state) => state.topNMonths);

  return (
    <figure>
      <figcaption>
        <ul>
          <li>{LEGEND_MONTH_RANK}</li>
          <li>{getLegendFewerThanTopNMonthsText(topNMonths)}</li>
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
                <th key={`subcolumn_${index}`}>{getWeekTitle(index, 2)}</th>
              ))}
          </tr>
        </thead>
        <tbody>
          {Array(yearlyRoadmap.numTotalRows)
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
    </figure>
  );
}
