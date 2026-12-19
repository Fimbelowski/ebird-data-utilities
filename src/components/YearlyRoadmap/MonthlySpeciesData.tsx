import getOrdinalNumber from '../../getOrdinalNumber/getOrdinalNumber';
import getSpeciesMonthRank from './getSpeciesMonthRank';
import getSpeciesNumAcceptableMonths from './getSpeciesNumAcceptableMonths';
import type { MonthlySpeciesData } from './types';
import { NUM_WEEKS_PER_MONTH } from '../../constants';
import useBoundStore from '../../store/useBoundStore';
import useEbirdTaxonomy from '../../ebirdTaxonomy/useEbirdTaxonomy';

interface Props {
  monthIndex: number;
  monthlySpeciesData?: MonthlySpeciesData;
}

export default function MonthlySpeciesData({
  monthIndex,
  monthlySpeciesData,
}: Props) {
  const addExcludedSpecies = useBoundStore((state) => state.addExcludedSpecies);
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

  const { ebirdTaxonomy } = useEbirdTaxonomy();

  return (
    <>
      <td style={{ textWrap: 'nowrap' }}>
        {monthlySpeciesData?.species && (
          <>
            {makeSpeciesNamesLinks ? (
              <a
                href={ebirdTaxonomy.getSpeciesPageLink(
                  monthlySpeciesData.species,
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
                  (
                  {getOrdinalNumber(
                    getSpeciesMonthRank(
                      yearlyRoadmap!,
                      monthlySpeciesData.species,
                      monthIndex,
                    ),
                  )}
                  )
                </span>
                {getSpeciesNumAcceptableMonths(
                  yearlyRoadmap!,
                  monthlySpeciesData.species,
                ) < topNMonths && <span> (!)</span>}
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
