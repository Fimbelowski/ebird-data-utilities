import { useMemo } from 'react';

import classNames from '../../classNames/classNames';
import getLegendFewerThanTopNMonthsDescription from '../../yearlyRoadmap/getLegendFewerThanTopNMonthsDescription';
import getLocaleMonthNameLong from '../../yearlyRoadmap/getLocaleMonthNameLong';
import getNumTotalRows from '../../yearlyRoadmap/getNumTotalRows';
import getWeekTitle from '../../yearlyRoadmap/getWeekTitle';
import { legendMonthRankDescription } from './constants';
import MonthHeader from './table/MonthHeader';
import MonthlySpeciesData from './MonthlySpeciesData';
import { NUM_MONTHS_PER_YEAR, NUM_WEEKS_PER_MONTH } from '../../constants';
import useBoundStore from '../../store/useBoundStore';

const COL_SPAN = NUM_WEEKS_PER_MONTH + 2;

export default function YearlyRoadmapTable() {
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
      <table className="block border-4 max-w-full overflow-x-scroll rounded-sm">
        <colgroup span={NUM_MONTHS_PER_YEAR}>
          {Array(NUM_WEEKS_PER_MONTH + 1)
            .fill(null)
            .map((_, colIndex) => (
              <col key={`col_${colIndex}`} span={COL_SPAN} />
            ))}
        </colgroup>
        <thead>
          <tr>
            {Array(NUM_MONTHS_PER_YEAR)
              .fill(null)
              .map((_, monthIndex) => (
                <MonthHeader
                  index={monthIndex}
                  numColumnsPerMonth={NUM_WEEKS_PER_MONTH + 2}
                />
              ))}
          </tr>
          <tr>
            {Array(NUM_MONTHS_PER_YEAR * (NUM_WEEKS_PER_MONTH + 2))
              .fill(null)
              .map((_, index) => (
                <th
                  className={classNames('border-b border-b-gray-300', {
                    'border-l border-l-gray-300': true,
                  })}
                  key={`subcolumn_${index}`}
                >
                  {getWeekTitle(index, 2)}
                </th>
              ))}
          </tr>
        </thead>
        <tbody>
          {Array(getNumTotalRows(yearlyRoadmap!))
            .fill(null)
            .map((_, rowIndex) => (
              <tr key={`row_${rowIndex}`}>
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
            ))}
        </tbody>
      </table>
    </figure>
  );
}
