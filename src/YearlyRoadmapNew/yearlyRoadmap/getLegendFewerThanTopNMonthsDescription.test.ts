import { describe, expect, it } from 'vitest';

import { getLegendFewerThanTopNMonthsDescription } from '../../YearlyRoadmapNew/yearlyRoadmap/getLegendFewerThanTopNMonthsDescription';

describe('getLegendFewerThanTopNMonthsDescription', () => {
  it('returns the correct description', () => {
    expect(getLegendFewerThanTopNMonthsDescription(2)).toBe(
      '(!) = Species has fewer than "Top N Months" (2) qualifying months',
    );

    expect(getLegendFewerThanTopNMonthsDescription(3)).toBe(
      '(!) = Species has fewer than "Top N Months" (3) qualifying months',
    );

    expect(getLegendFewerThanTopNMonthsDescription(4)).toBe(
      '(!) = Species has fewer than "Top N Months" (4) qualifying months',
    );
  });
});
