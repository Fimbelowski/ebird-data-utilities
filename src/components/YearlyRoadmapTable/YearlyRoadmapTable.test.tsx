import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-react';

import buildYearlyRoadmap from '../../buildYearlyRoadmap/buildYearlyRoadmap';
import exampleBarchartData from '../../parseBarchart/testData/example.txt?raw';
import {
  NUM_MONTHS_PER_YEAR,
  NUM_WEEKS_PER_MONTH,
  NUM_WEEKS_PER_YEAR,
} from '../../constants';
import parseBarchart from '../../parseBarchart/parseBarchart';
import parseRawEbirdTaxonomy from '../../ebirdTaxonomy/parseRawEbirdTaxonomy';
import rawEbirdTaxonomy from '../../ebirdTaxonomy/rawEbirdTaxonomy.txt?raw';
import YearlyRoadmapTable from './YearlyRoadmapTable';

describe('YearlyRoadmapTable', () => {
  const barchart = parseBarchart(exampleBarchartData);
  const ebirdTaxonomy = parseRawEbirdTaxonomy(rawEbirdTaxonomy);
  const exampleYearlyRoadmap = buildYearlyRoadmap(barchart, ebirdTaxonomy, {
    minimumFrequencyThreshold: 0.05,
    minimumWeeksPerMonthAtThreshold: 3,
    topNMonths: 2,
  });

  it('renders a table with NUM_MONTHS_PER_YEAR <colgroup>s', async () => {
    const screen = await render(
      <YearlyRoadmapTable yearlyRoadmap={exampleYearlyRoadmap} />,
    );

    // await expect(screen.get)
  });
  it('renders a table with NUM_MONTHS_PER_YEAR * (NUM_WEEKS_PER_MONTH + 1) <col>s', () => {});
  it('renders a <th> for each month of the year', () => {});
  it('renders an empty <th> and 4 <th>s for each week of each month of the year', () => {});
  it('renders as many <tr>s within the <tbody> as needed to accomodate the month with the most species', () => {});
});
