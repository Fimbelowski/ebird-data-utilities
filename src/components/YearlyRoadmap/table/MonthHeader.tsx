import classNames from '../../../classNames/classNames';
import getLocaleMonthNameLong from '../../../yearlyRoadmap/getLocaleMonthNameLong';

interface Props {
  index: number;
  numColumnsPerMonth: number;
}

export default function MonthHeader({ index, numColumnsPerMonth }: Props) {
  return (
    <th
      className={classNames('border-b border-b-gray-300', {
        'border-l-4': index !== 0,
      })}
      colSpan={numColumnsPerMonth}
    >
      {getLocaleMonthNameLong(index)}
    </th>
  );
}
