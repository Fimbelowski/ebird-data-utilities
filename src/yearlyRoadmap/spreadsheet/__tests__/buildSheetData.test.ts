import { describe, expect, it } from 'vitest';

import { buildSheetData } from '../buildSheetData';
import {
  erieCountyYearlyRoadmap,
  newYorkStateYearlyRoadmap,
  suffolkCountyYearlyRoadmap,
} from '../../__tests__/testData/exampleBarcharts';

describe('buildSheetData', () => {
  it('matches snapshots', () => {
    expect(
      buildSheetData(erieCountyYearlyRoadmap, 2, true, true),
    ).toMatchSnapshot();

    expect(
      buildSheetData(suffolkCountyYearlyRoadmap, 2, true, true),
    ).toMatchSnapshot();

    expect(
      buildSheetData(newYorkStateYearlyRoadmap, 2, true, true),
    ).toMatchSnapshot();

    expect(
      buildSheetData(erieCountyYearlyRoadmap, 1, true, true),
    ).toMatchSnapshot();

    expect(
      buildSheetData(erieCountyYearlyRoadmap, 12, true, true),
    ).toMatchSnapshot();

    expect(
      buildSheetData(erieCountyYearlyRoadmap, 2, false, true),
    ).toMatchSnapshot();

    expect(
      buildSheetData(erieCountyYearlyRoadmap, 2, true, false),
    ).toMatchSnapshot();

    expect(
      buildSheetData(erieCountyYearlyRoadmap, 2, false, false),
    ).toMatchSnapshot();
  });
});
