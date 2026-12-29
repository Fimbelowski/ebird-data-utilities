import Button from '../Button/Button';
import classNames from '../../classNames/classNames';
import getOrdinalNumber from '../../getOrdinalNumber/getOrdinalNumber';
import getSpeciesMonthRank from '../../yearlyRoadmap/getSpeciesMonthRank';
import getSpeciesNumAcceptableMonths from '../../yearlyRoadmap/getSpeciesNumAcceptableMonths';
import mapArbitraryNumberOfElements from '../../mapArbitraryNumberOfElements/mapArbitraryNumberOfElement';
import type { MonthlySpeciesData } from './types';
import { NUM_WEEKS_PER_MONTH } from '../../constants';
import useBoundStore from '../../store/useBoundStore';

interface Props {
  hasBottomNeighbor: boolean;
  hasLeftNeighbor: boolean;
  hasRightNeighbor: boolean;
  monthIndex: number;
  monthlySpeciesData?: MonthlySpeciesData;
}

export default function MonthlySpeciesData({
  hasBottomNeighbor,
  hasLeftNeighbor,
  hasRightNeighbor,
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

  return (
    <>
      <td
        className={classNames('px-1 text-nowrap', {
          'border-b border-b-gray-300':
            monthlySpeciesData === undefined || hasBottomNeighbor,
          'border-b-4': monthlySpeciesData !== undefined && !hasBottomNeighbor,
          'border-l-4': monthIndex !== 0 && monthlySpeciesData !== undefined,
        })}
      >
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
      <td
        className={classNames('border-r border-r-gray-300 px-1 py-px', {
          'border-b border-gray-300':
            monthlySpeciesData === undefined || hasBottomNeighbor,
          'border-b-4': monthlySpeciesData !== undefined && !hasBottomNeighbor,
        })}
      >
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
          className={classNames({
            'border-b border-b-gray-300':
              monthlySpeciesData === undefined || hasBottomNeighbor,
            'border-b-4':
              monthlySpeciesData !== undefined && !hasBottomNeighbor,
            'border-l border-l-gray-300': weekIndex !== 0,
            'border-r border-r-gray-300': monthlySpeciesData === undefined,
            'border-r-4':
              weekIndex === NUM_WEEKS_PER_MONTH - 1 &&
              monthlySpeciesData !== undefined,
          })}
          key={`week_${weekIndex}`}
          style={{ textAlign: 'end' }}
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
