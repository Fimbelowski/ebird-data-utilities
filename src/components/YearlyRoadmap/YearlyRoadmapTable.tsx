import { useMemo } from 'react';

import { classNames } from '../../YearlyRoadmapNew/classNames';
import { getLegendFewerThanTopNMonthsDescription } from '../../yearlyRoadmap/getLegendFewerThanTopNMonthsDescription';
import { getLocaleMonthNameLong } from '../../yearlyRoadmap/getLocaleMonthNameLong';
import { getNumTotalRows } from '../../yearlyRoadmap/getNumTotalRows';
import { getWeekTitle } from '../../yearlyRoadmap/getWeekTitle';
import { legendMonthRankDescription } from './constants';
import { mapArbitraryNumberOfElements } from '../../YearlyRoadmapNew/mapArbitraryNumberOfElement';
import { MonthlySpeciesData } from './MonthlySpeciesData';
import { NUM_MONTHS_PER_YEAR, NUM_WEEKS_PER_MONTH } from '../../constants';
import { useBoundStore } from '../../YearlyRoadmapNew/store/useBoundStore';

const NUM_NON_FREQUENCY_COLUMNS_PER_MONTH = 2;
const NUM_COLUMNS_PER_MONTH =
  NUM_WEEKS_PER_MONTH + NUM_NON_FREQUENCY_COLUMNS_PER_MONTH;

export function YearlyRoadmapTable() {
  const topNMonths = useBoundStore((state) => state.topNMonths);
  const yearlyRoadmap = useBoundStore((state) => state.yearlyRoadmap);

  const monthNames = useMemo(() => {
    const ret: string[] = [];

    for (let i = 0; i < NUM_MONTHS_PER_YEAR; i++) {
      ret.push(getLocaleMonthNameLong(i));
    }

    return ret;
  }, []);

  return (
    <figure>
      <figcaption>
        <ul>
          <li>{legendMonthRankDescription}</li>
          <li>{getLegendFewerThanTopNMonthsDescription(topNMonths)}</li>
        </ul>
      </figcaption>
      <table className="block border-2 max-w-full overflow-x-scroll rounded-sm">
        <colgroup span={NUM_MONTHS_PER_YEAR}>
          {mapArbitraryNumberOfElements(
            NUM_WEEKS_PER_MONTH + 1,
            (colgroupIndex) => (
              <col
                key={`colgroup-${colgroupIndex}`}
                span={NUM_COLUMNS_PER_MONTH}
              />
            ),
          )}
        </colgroup>
        <thead>
          <tr>
            {mapArbitraryNumberOfElements(NUM_MONTHS_PER_YEAR, (monthIndex) => (
              <th
                className="border border-gray-300"
                colSpan={NUM_COLUMNS_PER_MONTH}
                key={`month-${monthIndex}`}
              >
                {getLocaleMonthNameLong(monthIndex)}
              </th>
            ))}
          </tr>
          <tr>
            {mapArbitraryNumberOfElements(
              NUM_MONTHS_PER_YEAR * NUM_COLUMNS_PER_MONTH,
              (weekIndex) => (
                <th
                  className={classNames('border-gray-300', {
                    border: weekIndex % NUM_COLUMNS_PER_MONTH >= 2,
                  })}
                  key={`week-${weekIndex}`}
                >
                  {getWeekTitle(weekIndex, NUM_NON_FREQUENCY_COLUMNS_PER_MONTH)}
                </th>
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {mapArbitraryNumberOfElements(
            getNumTotalRows(yearlyRoadmap!),
            (rowIndex) => (
              <tr key={`row-${rowIndex}`}>
                {monthNames.map((_, monthIndex) => (
                  <MonthlySpeciesData
                    key={`row_${rowIndex}_month_data_${monthIndex}`}
                    monthIndex={monthIndex}
                    monthlySpeciesData={
                      yearlyRoadmap!.monthlyBreakdown[monthIndex][rowIndex]
                    }
                  />
                ))}
              </tr>
            ),
          )}
        </tbody>
      </table>
    </figure>
  );
}
