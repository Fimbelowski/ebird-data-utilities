import { describe, expect, it } from 'vitest';

import { frequencyToHexColor } from '../../YearlyRoadmapNew/yearlyRoadmap/frequencyToHexColor';

describe('frequencyToHexColor', () => {
  it('returns the correct hex color for a given frequency', () => {
    expect(frequencyToHexColor(1)).toBe('#00FF00');
    expect(frequencyToHexColor(0.75)).toBe('#40FF40');
    expect(frequencyToHexColor(0.5)).toBe('#80FF80');
    expect(frequencyToHexColor(0.25)).toBe('#BFFFBF');
    expect(frequencyToHexColor(0.11)).toBe('#E3FFE3');
    expect(frequencyToHexColor(0)).toBe('#FFFFFF');
  });
});
