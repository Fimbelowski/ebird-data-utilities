import { describe, expect, it } from 'vitest';

import { exampleErieCountyYearlyRoadmap } from '../../testData/yearlyRoadmaps';
import monthlySpeciesDataHasNeighbor from '../monthlySpeciesDataHasNeighbor';

describe('monthlySpeciesDataHasNeighbor', () => {
  // First row in month
  it('correctly returns whether or not there is a bottom neighbor', () => {
    expect(
      monthlySpeciesDataHasNeighbor(
        exampleErieCountyYearlyRoadmap.monthlyBreakdown,
        0,
        0,
        'bottom',
      ),
    ).toBe(true);

    // Last row in month
    expect(
      monthlySpeciesDataHasNeighbor(
        exampleErieCountyYearlyRoadmap.monthlyBreakdown,
        0,
        9,
        'bottom',
      ),
    ).toBe(false);

    // "Out of range" row in month
    expect(
      monthlySpeciesDataHasNeighbor(
        exampleErieCountyYearlyRoadmap.monthlyBreakdown,
        0,
        10,
        'bottom',
      ),
    ).toBe(false);
  });

  it('correctly returns whether or not there is a left neighbor', () => {
    // Any row in first month
    expect(
      monthlySpeciesDataHasNeighbor(
        exampleErieCountyYearlyRoadmap.monthlyBreakdown,
        0,
        0,
        'left',
      ),
    ).toBe(false);

    // Row in second month with left neighbor
    expect(
      monthlySpeciesDataHasNeighbor(
        exampleErieCountyYearlyRoadmap.monthlyBreakdown,
        1,
        0,
        'left',
      ),
    ).toBe(true);

    // Row in second month without left neighbor
    expect(
      monthlySpeciesDataHasNeighbor(
        exampleErieCountyYearlyRoadmap.monthlyBreakdown,
        1,
        12,
        'left',
      ),
    ).toBe(false);
  });

  it('correctly returns whether or not there is a right neighbor', () => {
    // Row in second month with right neighbor
    expect(
      monthlySpeciesDataHasNeighbor(
        exampleErieCountyYearlyRoadmap.monthlyBreakdown,
        1,
        0,
        'right',
      ),
    ).toBe(true);

    // Row in second month without right neighbor
    expect(
      monthlySpeciesDataHasNeighbor(
        exampleErieCountyYearlyRoadmap.monthlyBreakdown,
        1,
        12,
        'right',
      ),
    ).toBe(false);

    // Any row in last month
    expect(
      monthlySpeciesDataHasNeighbor(
        exampleErieCountyYearlyRoadmap.monthlyBreakdown,
        11,
        0,
        'right',
      ),
    ).toBe(false);
  });

  it('correctly returns whether or not there is a top neighbor', () => {
    // First row in any month
    expect(
      monthlySpeciesDataHasNeighbor(
        exampleErieCountyYearlyRoadmap.monthlyBreakdown,
        0,
        0,
        'top',
      ),
    ).toBe(false);

    // Row in any month with top neighbor
    expect(
      monthlySpeciesDataHasNeighbor(
        exampleErieCountyYearlyRoadmap.monthlyBreakdown,
        0,
        1,
        'top',
      ),
    ).toBe(true);

    // "Out of range" cell in any month with top neighbor
    expect(
      monthlySpeciesDataHasNeighbor(
        exampleErieCountyYearlyRoadmap.monthlyBreakdown,
        0,
        10,
        'top',
      ),
    ).toBe(true);
  });
});
