import { describe, expect, it } from 'vitest';

import { buildSheetData } from './buildSheetData';
import {
  exampleErieCountyYearlyRoadmap,
  exampleNewYorkStateYearlyRoadmap,
  exampleSuffolkCountyYearlyRoadmap,
} from '../../__testData__/yearlyRoadmaps';

describe('buildSheetData', () => {
  it('matches snapshots', () => {
    expect(
      buildSheetData(exampleErieCountyYearlyRoadmap, 2, true, true),
    ).toMatchSnapshot();

    expect(
      buildSheetData(exampleSuffolkCountyYearlyRoadmap, 2, true, true),
    ).toMatchSnapshot();

    expect(
      buildSheetData(exampleNewYorkStateYearlyRoadmap, 2, true, true),
    ).toMatchSnapshot();

    expect(
      buildSheetData(exampleErieCountyYearlyRoadmap, 1, true, true),
    ).toMatchSnapshot();

    expect(
      buildSheetData(exampleErieCountyYearlyRoadmap, 12, true, true),
    ).toMatchSnapshot();

    expect(
      buildSheetData(exampleErieCountyYearlyRoadmap, 2, false, true),
    ).toMatchSnapshot();

    expect(
      buildSheetData(exampleErieCountyYearlyRoadmap, 2, true, false),
    ).toMatchSnapshot();

    expect(
      buildSheetData(exampleErieCountyYearlyRoadmap, 2, false, false),
    ).toMatchSnapshot();
  });
});
