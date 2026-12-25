import { describe, expect, it } from 'vitest';

import buildYearlyRoadmap from '../../components/YearlyRoadmap/buildYearlyRoadmap';
import EbirdTaxonomy from '../../ebirdTaxonomy/EbirdTaxonomy';
import ebirdTaxonomyRaw from '../../EbirdTaxonomy/rawEbirdTaxonomy.txt';
import erieCountyBarchartRaw from './testData/erieCountyBarchart.txt?raw';
import getNumTotalRows from '../getNumTotalRows';
import newYorkStateBarchartRaw from './testData/newYorkStateBarchart.txt';
import parseBarchart from '../../parseBarchart/parseBarchart';
import parseRawEbirdTaxonomy from '../../ebirdTaxonomy/parseRawEbirdTaxonomy';
import suffolkCountyBarchartRaw from './testData/suffolkCountyBarchart.txt?raw';

describe('getNumTotalRows', () => {
  it('returns the correct number of total rows', () => {
    const ebirdTaxonomy = new EbirdTaxonomy();

    const erieCountyBarchart = parseBarchart(erieCountyBarchartRaw);
    const suffolkCountyBarchart = parseBarchart(suffolkCountyBarchartRaw);
    const newYorkStateBarchart = parseBarchart(newYorkStateBarchartRaw);

    const erieCountyYearlyRoadmap = buildYearlyRoadmap({
      barchart: erieCountyBarchart,
      ebirdTaxonomy,
      excludedSpeciesCommonNames: new Set(),
      minimumFrequencyThreshold: 0.05,
      minimumWeeksPerMonthAtOrAboveThreshold: 3,
      topNMonths: 2,
    });
  });
});
