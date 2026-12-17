export default function getLocaleMonthNameLong(monthIndex: number) {
  return new Date(0, monthIndex).toLocaleString('default', { month: 'long' });
}
