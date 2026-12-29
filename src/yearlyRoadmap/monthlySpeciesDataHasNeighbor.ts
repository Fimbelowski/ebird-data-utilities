import type { MonthlyBreakdown } from '../components/YearlyRoadmap/types';

type NeighborType = 'bottom' | 'left' | 'right' | 'top';

export default function monthlySpeciesDataHasNeighbor(
  monthlyBreakdown: MonthlyBreakdown,
  monthIndex: number,
  rowIndex: number,
  neighborType: NeighborType,
) {
  if (neighborType === 'bottom') {
    return monthlyBreakdown[monthIndex]?.[rowIndex + 1] !== undefined;
  } else if (neighborType === 'left') {
    return monthlyBreakdown[monthIndex - 1]?.[rowIndex] !== undefined;
  } else if (neighborType === 'right') {
    return monthlyBreakdown[monthIndex + 1]?.[rowIndex] !== undefined;
  }

  return monthlyBreakdown[monthIndex]?.[rowIndex - 1] !== undefined;
}
