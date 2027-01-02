import { describe, expect, it } from 'vitest';

import { getLocaleMonthNameLong } from '../../YearlyRoadmapNew/yearlyRoadmap/getLocaleMonthNameLong';

describe('getLocaleMonthNameLong', () => {
  // I was originally going to test this with various locales, but that doesn't seem feasible at the time of writing.
  // See: https://github.com/vitest-dev/vitest/issues/2071
  it('returns the correct month name', () => {
    expect(getLocaleMonthNameLong(0)).toBe('January');
    expect(getLocaleMonthNameLong(1)).toBe('February');
    expect(getLocaleMonthNameLong(2)).toBe('March');
    expect(getLocaleMonthNameLong(3)).toBe('April');
    expect(getLocaleMonthNameLong(4)).toBe('May');
    expect(getLocaleMonthNameLong(5)).toBe('June');
    expect(getLocaleMonthNameLong(6)).toBe('July');
    expect(getLocaleMonthNameLong(7)).toBe('August');
    expect(getLocaleMonthNameLong(8)).toBe('September');
    expect(getLocaleMonthNameLong(9)).toBe('October');
    expect(getLocaleMonthNameLong(10)).toBe('November');
    expect(getLocaleMonthNameLong(11)).toBe('December');
  });
});
