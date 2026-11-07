import getSpeciesPageLink from './getSpeciesPageLink';
import type { MonthlySpeciesData } from '../../buildYearlyRoadmap/types';
import { NUM_WEEKS_PER_MONTH } from '../../constants';
import useBoundStore from '../../store/useBoundStore';

interface Props {
  monthlySpeciesData?: MonthlySpeciesData;
}

export default function MonthlySpeciesData({ monthlySpeciesData }: Props) {
  const addExcludedSpecies = useBoundStore((state) => state.addExcludedSpecies);
  const ebirdTaxonomy = useBoundStore((state) => state.ebirdTaxonomy);
  const includeLocationCodeInLinks = useBoundStore(
    (state) => state.includeLocationCodeInLinks,
  );
  const locationCode = useBoundStore((state) => state.locationCode);

  return (
    <>
      <td style={{ textWrap: 'nowrap' }}>
        {monthlySpeciesData?.species && (
          <a
            href={getSpeciesPageLink(
              monthlySpeciesData.species,
              ebirdTaxonomy,
              locationCode,
              includeLocationCodeInLinks,
            )}
            target="_blank"
          >
            {monthlySpeciesData?.species}
          </a>
        )}
      </td>
      <td>
        {monthlySpeciesData && (
          <button
            onClick={() => addExcludedSpecies(monthlySpeciesData.species)}
            style={{ textWrap: 'nowrap' }}
          >
            Exclude Species
          </button>
        )}
      </td>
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
