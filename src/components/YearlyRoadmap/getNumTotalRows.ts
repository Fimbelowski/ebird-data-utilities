import type { YearlyRoadmap } from './types';

export default function getNumTotalRows(yearlyRoadmap: YearlyRoadmap) {
  return yearlyRoadmap.monthlyBreakdown.reduce(
    (currentNumTotalRows, currentMonthlyBreakdown) =>
      Math.max(currentNumTotalRows, currentMonthlyBreakdown.length),
    0,
  );
}
