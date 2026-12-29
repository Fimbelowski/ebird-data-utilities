import { useMemo } from 'react';

import getLegendFewerThanTopNMonthsDescription from '../../yearlyRoadmap/getLegendFewerThanTopNMonthsDescription';
import getLocaleMonthNameLong from '../../yearlyRoadmap/getLocaleMonthNameLong';
import getNumTotalRows from '../../yearlyRoadmap/getNumTotalRows';
import { legendMonthRankDescription } from './constants';
import mapArbitraryNumberOfElements from '../../mapArbitraryNumberOfElements/mapArbitraryNumberOfElement';
import MonthHeader from './table/MonthHeader';
import MonthlySpeciesData from './MonthlySpeciesData';
import monthlySpeciesDataHasNeighbor from '../../yearlyRoadmap/monthlySpeciesDataHasNeighbor';
import { NUM_MONTHS_PER_YEAR, NUM_WEEKS_PER_MONTH } from '../../constants';
import useBoundStore from '../../store/useBoundStore';
import WeekHeader from './table/WeekHeader';

const NUM_NON_FREQUENCY_COLUMNS_PER_MONTH = 2;
const NUM_COLUMNS_PER_MONTH =
  NUM_WEEKS_PER_MONTH + NUM_NON_FREQUENCY_COLUMNS_PER_MONTH;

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
              <MonthHeader
                index={monthIndex}
                key={`month-${monthIndex}`}
                numColumnsPerMonth={NUM_COLUMNS_PER_MONTH}
              />
            ))}
          </tr>
          <tr>
            {mapArbitraryNumberOfElements(
              NUM_MONTHS_PER_YEAR * NUM_COLUMNS_PER_MONTH,
              (weekIndex) => (
                <WeekHeader
                  headerIndex={weekIndex}
                  key={`week-${weekIndex}`}
                  numColumnsPerMonth={NUM_COLUMNS_PER_MONTH}
                  numSkippedColumns={NUM_NON_FREQUENCY_COLUMNS_PER_MONTH}
                />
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
                    hasBottomNeighbor={monthlySpeciesDataHasNeighbor(
                      yearlyRoadmap!.monthlyBreakdown,
                      monthIndex,
                      rowIndex,
                      'bottom',
                    )}
                    hasLeftNeighbor={monthlySpeciesDataHasNeighbor(
                      yearlyRoadmap!.monthlyBreakdown,
                      monthIndex,
                      rowIndex,
                      'left',
                    )}
                    hasRightNeighbor={monthlySpeciesDataHasNeighbor(
                      yearlyRoadmap!.monthlyBreakdown,
                      monthIndex,
                      rowIndex,
                      'right',
                    )}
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
