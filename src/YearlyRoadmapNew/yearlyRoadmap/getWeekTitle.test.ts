import { describe, expect, it } from 'vitest';

import { getWeekTitle } from '../../YearlyRoadmapNew/yearlyRoadmap/getWeekTitle';

describe('getWeekTitle', () => {
  it('returns an empty string for skipped columns', () => {
    expect(getWeekTitle(0, 1)).toBe('');
    expect(getWeekTitle(0, 2)).toBe('');
    expect(getWeekTitle(1, 2)).toBe('');
    expect(getWeekTitle(5, 1)).toBe('');
    expect(getWeekTitle(6, 2)).toBe('');
    expect(getWeekTitle(7, 2)).toBe('');
  });

  it('returns the correct title for non-skipped columns', () => {
    expect(getWeekTitle(1, 1)).toBe('W1');
    expect(getWeekTitle(2, 1)).toBe('W2');
    expect(getWeekTitle(3, 1)).toBe('W3');
    expect(getWeekTitle(4, 1)).toBe('W4');

    expect(getWeekTitle(2, 2)).toBe('W1');
    expect(getWeekTitle(3, 2)).toBe('W2');
    expect(getWeekTitle(4, 2)).toBe('W3');
    expect(getWeekTitle(5, 2)).toBe('W4');

    expect(getWeekTitle(6, 1)).toBe('W1');
    expect(getWeekTitle(7, 1)).toBe('W2');
    expect(getWeekTitle(8, 1)).toBe('W3');
    expect(getWeekTitle(9, 1)).toBe('W4');

    expect(getWeekTitle(8, 2)).toBe('W1');
    expect(getWeekTitle(9, 2)).toBe('W2');
    expect(getWeekTitle(10, 2)).toBe('W3');
    expect(getWeekTitle(11, 2)).toBe('W4');
  });
});
