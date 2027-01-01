import { describe, expect, it } from 'vitest';

import {
  erieCountyYearlyRoadmap,
  newYorkStateYearlyRoadmap,
  suffolkCountyYearlyRoadmap,
} from './testData/exampleBarcharts';
import { getNumTotalRows } from '../getNumTotalRows';

describe('getNumTotalRows', () => {
  it('returns the correct number of total rows', () => {
    expect(getNumTotalRows(erieCountyYearlyRoadmap)).toMatchSnapshot(
      'Erie County',
    );

    expect(getNumTotalRows(suffolkCountyYearlyRoadmap)).toMatchSnapshot(
      'Suffolk County',
    );

    expect(getNumTotalRows(newYorkStateYearlyRoadmap)).toMatchSnapshot(
      'New York State',
    );
  });
});
