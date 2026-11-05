import type { MonthlySpeciesData } from '../../buildYearlyRoadmap/types';
import { NUM_WEEKS_PER_MONTH } from '../../constants';
import useBoundStore from '../../store/useBoundStore';

interface Props {
  monthlySpeciesData?: MonthlySpeciesData;
}

export default function MonthlySpeciesData({ monthlySpeciesData }: Props) {
  const addExcludedSpecies = useBoundStore((state) => state.addExcludedSpecies);
  const ebirdTaxonomy = useBoundStore((state) => state.ebirdTaxonomy);
  const locationCode = useBoundStore((state) => state.locationCode);

  function getSpeciesPageLink(species: string | undefined) {
    if (species === undefined) {
      return '';
    }

    const ebirdSpecies = ebirdTaxonomy.get(species);

    if (ebirdSpecies === undefined) {
      throw new Error(`Unrecognized species: ${species}`);
    }

    return `https://ebird.org/species/${ebirdSpecies.speciesCode}/${locationCode}`;
  }

  return (
    <>
      <td style={{ textWrap: 'nowrap' }}>
        <a
          href={getSpeciesPageLink(monthlySpeciesData?.species)}
          target="_blank"
        >
          {monthlySpeciesData?.species}
        </a>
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
