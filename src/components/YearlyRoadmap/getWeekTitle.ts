import { NUM_WEEKS_PER_MONTH } from '../../constants';

const MIN_NUM_COLUMNS_PER_MONTH = 5;

export default function getWeekTitle(
  columnIndex: number,
  numColumnsPerMonth: 5 | 6,
) {
  const remainder = columnIndex % numColumnsPerMonth;

  return remainder >= numColumnsPerMonth - NUM_WEEKS_PER_MONTH
    ? `W${remainder - (numColumnsPerMonth - MIN_NUM_COLUMNS_PER_MONTH)}`
    : '';
}
