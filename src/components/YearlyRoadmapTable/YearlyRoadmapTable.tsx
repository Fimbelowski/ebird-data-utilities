import MonthlySpeciesData from './MonthlySpeciesData';
import { NUM_MONTHS_PER_YEAR, NUM_WEEKS_PER_MONTH } from '../../constants';
import { useStore } from '../../useStore';
import type { YearlyRoadmap } from '../../buildYearlyRoadmap/types';

interface Props {
  yearlyRoadmap: YearlyRoadmap;
}

const MONTHS: string[] = [];

for (let i = 0; i < NUM_MONTHS_PER_YEAR; i++) {
  MONTHS.push(new Date(0, i).toLocaleString('default', { month: 'long' }));
}

export default function YearlyRoadmapTable({ yearlyRoadmap }: Props) {
  const ebirdTaxonomy = useStore((state) => state.ebirdTaxonomy);

  const numRows = yearlyRoadmap.monthlyBreakdown.reduce(
    (previousMax, currentMonth) => Math.max(previousMax, currentMonth.length),
    0,
  );

  function getSpeciesPageLink(species: string) {
    console.log(ebirdTaxonomy.get(species));
    return 'test...';
  }

  function getSubcolumnTitle(subcolumnIndex: number) {
    const remainder = subcolumnIndex % (NUM_WEEKS_PER_MONTH + 1);

    return remainder === 0 ? undefined : `W${remainder}`;
  }

  return (
    <table>
      <colgroup>
        {Array(NUM_WEEKS_PER_MONTH + 1)
          .fill(null)
          .map((_, colIndex) => (
            <col key={`col_${colIndex}`} span={NUM_WEEKS_PER_MONTH + 1} />
          ))}
      </colgroup>
      <thead>
        <tr>
          {MONTHS.map((month) => (
            <th key={month} colSpan={NUM_WEEKS_PER_MONTH + 1}>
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
