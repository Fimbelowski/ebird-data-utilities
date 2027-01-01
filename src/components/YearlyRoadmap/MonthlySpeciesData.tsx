import { Button } from '../Button/Button';
import { frequencyToHexColor } from '../../yearlyRoadmap/frequencyToHexColor';
import { getOrdinalNumber } from '../../getOrdinalNumber/getOrdinalNumber';
import { getSpeciesMonthRank } from '../../yearlyRoadmap/getSpeciesMonthRank';
import { getSpeciesNumAcceptableMonths } from '../../yearlyRoadmap/getSpeciesNumAcceptableMonths';
import { mapArbitraryNumberOfElements } from '../../YearlyRoadmapNew/mapArbitraryNumberOfElement';
import type { MonthlySpeciesData } from './types';
import { NUM_WEEKS_PER_MONTH } from '../../constants';
import { useBoundStore } from '../../YearlyRoadmapNew/store/useBoundStore';

interface Props {
  monthIndex: number;
  monthlySpeciesData?: MonthlySpeciesData;
}

export function MonthlySpeciesData({ monthIndex, monthlySpeciesData }: Props) {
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

  return (
    <>
      <td className="border-y border-l border-gray-300 px-1 text-nowrap">
        {monthlySpeciesData?.species && (
          <>
            {makeSpeciesNamesLinks ? (
              <a
                className="text-blue-700 underline"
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
      <td className="border-r border-y border-gray-300 px-1 py-px">
        {monthlySpeciesData && (
          <Button
            className="text-nowrap"
            onClick={() => addExcludedSpecies(monthlySpeciesData.species)}
          >
            Exclude Species
          </Button>
        )}
      </td>
      {mapArbitraryNumberOfElements(NUM_WEEKS_PER_MONTH, (weekIndex) => (
        <td
          className="border border-gray-300 px-1 text-end"
          key={`week_${weekIndex}`}
          style={{
            backgroundColor: frequencyToHexColor(
              monthlySpeciesData?.frequencies[weekIndex] ?? 0,
            ),
          }}
        >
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
