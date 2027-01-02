import type { YearlyRoadmap } from '../YearlyRoadmapNew/components/YearlyRoadmap/types';

export function getNumTotalRows(yearlyRoadmap: YearlyRoadmap) {
  return yearlyRoadmap.monthlyBreakdown.reduce(
    (currentNumTotalRows, currentMonthlyBreakdown) =>
      Math.max(currentNumTotalRows, currentMonthlyBreakdown.length),
    0,
  );
}
