import monthIndexToSheetColumnAddress from './monthIndexToSheetColumnAddress';
import type { MonthlyBreakdown } from './types';

const NUM_MONTH_COLUMN_SPAN = 5;
const NUM_ROWS_BEFORE_SPECIES_DATA = 6;
const UNICODE_CHAR_CODE_OFFSET = 65;

export default function buildSpeciesCommonNameToCellAddresses(
  monthlyBreakdown: MonthlyBreakdown,
  acceptableSpeciesCommonNames: Set<string>,
) {
  const speciesCommonNameToCellAddresses = new Map<string, string[]>();

  monthlyBreakdown.forEach((month, monthIndex) => {
    const columnAddress = monthIndexToSheetColumnAddress(monthIndex);
    console.log(columnAddress);
    month.forEach((row, rowIndex) => {
      // console.log(`${columnAddress}${rowIndex + 1}`);
    });
  });

  return speciesCommonNameToCellAddresses;
}
