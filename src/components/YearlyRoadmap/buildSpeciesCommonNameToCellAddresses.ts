import columnIndexToSheetColumnAddress from '../../yearlyRoadmap/columnIndexToSheetColumnAddress';
import type { MonthlyBreakdown } from './types';

export default function buildSpeciesCommonNameToCellAddresses(
  monthlyBreakdown: MonthlyBreakdown,
  acceptableSpeciesCommonNames: Set<string>,
) {
  const speciesCommonNameToCellAddresses = new Map<string, string[]>();

  monthlyBreakdown.forEach((month, monthIndex) => {
    const columnAddress = columnIndexToSheetColumnAddress(monthIndex);
    console.log(columnAddress);
    month.forEach((row, rowIndex) => {
      // console.log(`${columnAddress}${rowIndex  + 1}`);
    });
  });

  return speciesCommonNameToCellAddresses;
}
