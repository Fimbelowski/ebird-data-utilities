import { NUM_WEEKS_PER_MONTH } from '../../constants';

export default function getWeekTitle(
  columnIndex: number,
  numSkippedColumns: number,
) {
  const numColumnsPerMonth = NUM_WEEKS_PER_MONTH + numSkippedColumns;

  const remainder = columnIndex % numColumnsPerMonth;

  if (remainder < numSkippedColumns) {
    return '';
  }

  const weekNumber = remainder - numSkippedColumns + 1;

  return `W${weekNumber}`;
}
