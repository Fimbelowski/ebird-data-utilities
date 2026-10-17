import type { MonthlySpeciesData } from '../../buildYearlyRoadmap/types';
import { NUM_WEEKS_PER_MONTH } from '../../constants';

interface Props {
  monthlySpeciesData?: MonthlySpeciesData;
}

export default function MonthlySpeciesData({ monthlySpeciesData }: Props) {
  const frequencies = monthlySpeciesData?.frequencies ?? ['', '', '', ''];

  return (
    <>
      <td style={{ textWrap: 'nowrap' }}>{monthlySpeciesData?.species}</td>
      {Array(NUM_WEEKS_PER_MONTH)
        .fill(null)
        .map((_, weekIndex) => (
          <td key={`week_${weekIndex}`} style={{ textAlign: 'end' }}>
            {monthlySpeciesData?.frequencies[weekIndex].toLocaleString(
              undefined,
              {
                minimumFractionDigits: 1,
                maximumFractionDigits: 1,
                style: 'percent',
              },
            ) ?? ''}
          </td>
        ))}
    </>
  );
}
