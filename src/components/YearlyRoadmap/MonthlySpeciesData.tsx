import getOrdinalNumber from '../../getOrdinalNumber/getOrdinalNumber';
import getSpeciesPageLink from './getSpeciesPageLink';
import type { MonthlySpeciesData } from '../../buildYearlyRoadmap/types';
import { NUM_WEEKS_PER_MONTH } from '../../constants';
import useBoundStore from '../../store/useBoundStore';

interface Props {
  monthIndex: number;
  monthlySpeciesData?: MonthlySpeciesData;
}

export default function MonthlySpeciesData({
  monthIndex,
  monthlySpeciesData,
}: Props) {
  const addExcludedSpecies = useBoundStore((state) => state.addExcludedSpecies);
  const ebirdTaxonomy = useBoundStore((state) => state.ebirdTaxonomy);
  const includeLocationCodeInLinks = useBoundStore(
    (state) => state.includeLocationCodeInLinks,
  );
  const locationCode = useBoundStore((state) => state.locationCode);
  const makeSpeciesNamesLinks = useBoundStore(
    (state) => state.makeSpeciesNamesLinks,
  );
  const showRankIndicators = useBoundStore((state) => state.showRankIndicators);
  const topNMonths = useBoundStore((state) => state.topNMonths);
  const yearlyRoadmap = useBoundStore((state) => state.yearlyRoadmap);

  function getMonthRank(species: string, monthIndex: number) {
    const monthIndextoMonthRank =
      yearlyRoadmap!.speciesCommonNameToMonthIndexToMonthRank.get(species);

    if (monthIndextoMonthRank === undefined) {
      throw new Error(`Species "${species}" not found in yearly roadmap.`);
    }

    const rank = monthIndextoMonthRank.get(monthIndex);

    if (rank === undefined) {
      throw new Error(
        `Could not find rank for month ${monthIndex} for species "${species}".`,
      );
    }

    return getOrdinalNumber(rank);
  }

  function hasFewerAcceptableMonthsThanTopNMonths(species: string) {
    const monthIndextoMonthRank =
      yearlyRoadmap!.speciesCommonNameToMonthIndexToMonthRank.get(species);

    if (monthIndextoMonthRank === undefined) {
      throw new Error(`Species "${species}" not found in yearly roadmap.`);
    }

    return monthIndextoMonthRank.size < topNMonths;
  }

  return (
    <>
      <td style={{ textWrap: 'nowrap' }}>
        {monthlySpeciesData?.species && (
          <>
            {makeSpeciesNamesLinks ? (
              <a
                href={getSpeciesPageLink(
                  monthlySpeciesData.species,
                  ebirdTaxonomy,
                  locationCode,
                  includeLocationCodeInLinks,
                )}
                target="_blank"
              >
                {monthlySpeciesData.species}
              </a>
            ) : (
              <span>{monthlySpeciesData.species}</span>
            )}

            {showRankIndicators && topNMonths > 1 && (
              <>
                <span>
                  {' '}
                  ({getMonthRank(monthlySpeciesData.species, monthIndex)})
                </span>
                {hasFewerAcceptableMonthsThanTopNMonths(
                  monthlySpeciesData.species,
                ) && <span> (!)</span>}
              </>
            )}
          </>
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
