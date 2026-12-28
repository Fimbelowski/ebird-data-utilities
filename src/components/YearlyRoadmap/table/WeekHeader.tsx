import classNames from '../../../classNames/classNames';
import getWeekTitle from '../../../yearlyRoadmap/getWeekTitle';

interface Props {
  headerIndex: number;
  numColumnsPerMonth: number;
  numSkippedColumns: number;
}

export default function WeekHeader({
  headerIndex,
  numColumnsPerMonth,
  numSkippedColumns,
}: Props) {
  return (
    <th
      className={classNames('border-b border-b-gray-300', {
        'border-l border-l-gray-300': headerIndex % numColumnsPerMonth > 1,
        'border-l-4':
          headerIndex !== 0 && headerIndex % numColumnsPerMonth === 0,
      })}
    >
      {getWeekTitle(headerIndex, numSkippedColumns)}
    </th>
  );
}
