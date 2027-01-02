import { columnIndexToSheetColumnAddress } from './columnIndexToSheetColumnAddress';
import type { MonthlyBreakdown } from '../../YearlyRoadmapNew/components/YearlyRoadmap/types';

const NUM_COLUMNS_SPANNED_PER_MONTH = 5;
const NUM_ROWS_BEFORE_SPECIES_DATA = 6;

export function buildSpeciesCommonNameToCellAddresses(
  monthlyBreakdown: MonthlyBreakdown,
) {
  const speciesCommonNameToCellAddresses = new Map<string, Set<string>>();

  monthlyBreakdown.forEach((month, monthIndex) => {
    const columnAddress = columnIndexToSheetColumnAddress(
      NUM_COLUMNS_SPANNED_PER_MONTH * monthIndex,
    );

    month.forEach((row, rowIndex) => {
      const cellAddresses = speciesCommonNameToCellAddresses.getOrInsert(
        row.species,
        new Set(),
      );

      cellAddresses.add(
        `${columnAddress}${NUM_ROWS_BEFORE_SPECIES_DATA + rowIndex + 1}`,
      );
    });
  });

  return speciesCommonNameToCellAddresses;
}
