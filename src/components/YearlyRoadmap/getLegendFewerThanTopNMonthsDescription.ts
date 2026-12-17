import pluralize from '../../pluralize';

export default function getLegendFewerThanTopNMonthsDescription(
  topNMonths: number,
) {
  return `(!) = Species has fewer than "Top N Months" (${topNMonths}) qualifying ${pluralize('month', 'months', topNMonths)}`;
}
