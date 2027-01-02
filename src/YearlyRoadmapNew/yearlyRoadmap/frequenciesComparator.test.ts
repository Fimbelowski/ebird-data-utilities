import { describe, expect, it } from 'vitest';

import { frequenciesComparator } from '../../YearlyRoadmapNew/yearlyRoadmap/frequenciesComparator';

describe('frequenciesComparator', () => {
  it('returns -1 when the first set of frequencies should be first', () => {
    expect(
      frequenciesComparator([0.4, 0.2, 0.1, 0], [0.1, 0.2, 0.2, 0.1]),
    ).toBe(-1);
  });

  it('returns 1 when the second set of frequencies should be first', () => {
    expect(
      frequenciesComparator([0.1, 0.2, 0.2, 0.1], [0.4, 0.2, 0.1, 0]),
    ).toBe(1);
  });
  it('returns 0 when both sets of frequencies are considered equal', () => {
    expect(
      frequenciesComparator([0.2, 0.1, 0.1, 0.2], [0.1, 0.2, 0.2, 0.1]),
    ).toBe(0);
  });
});
