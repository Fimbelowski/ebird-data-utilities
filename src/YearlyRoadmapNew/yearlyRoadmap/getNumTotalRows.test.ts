import { describe, expect, it } from 'vitest';

import {
  exampleErieCountyYearlyRoadmap,
  exampleNewYorkStateYearlyRoadmap,
  exampleSuffolkCountyYearlyRoadmap,
} from '../__testData__/yearlyRoadmaps';
import { getNumTotalRows } from '../../YearlyRoadmapNew/yearlyRoadmap/getNumTotalRows';

describe('getNumTotalRows', () => {
  it('returns the correct number of total rows', () => {
    expect(getNumTotalRows(exampleErieCountyYearlyRoadmap)).toMatchSnapshot(
      'Erie County',
    );

    expect(getNumTotalRows(exampleSuffolkCountyYearlyRoadmap)).toMatchSnapshot(
      'Suffolk County',
    );

    expect(getNumTotalRows(exampleNewYorkStateYearlyRoadmap)).toMatchSnapshot(
      'New York State',
    );
  });
});
