import { describe, expect, it } from 'vitest';

import buildSpeciesCommonNameToCellAddresses from '../buildSpeciesCommonNameToCellAddresses';
import buildYearlyRoadmap from '../../components/YearlyRoadmap/buildYearlyRoadmap';
import EbirdTaxonomy from '../../ebirdTaxonomy/EbirdTaxonomy';
import erieCountyBarchart from './testData/erieCountyBarchart.txt?raw';
import parseBarchart from '../../parseBarchart/parseBarchart';
import rawEbirdTaxonomy from '../../EbirdTaxonomy/rawEbirdTaxonomy.txt?raw';

describe('buildSpeciesCommonNameToCellAddresses', () => {
  it('matches snapshots', () => {
    const ebirdTaxonomy = new EbirdTaxonomy(rawEbirdTaxonomy);

    const barchart = parseBarchart(erieCountyBarchart);

    const yearlyRoadmap = buildYearlyRoadmap({
      barchart,
      ebirdTaxonomy,
      excludedSpeciesCommonNames: new Set(),
      minimumFrequencyThreshold: 0.05,
      minimumWeeksPerMonthAtOrAboveThreshold: 3,
      topNMonths: 2,
    });

    const speciesCommonNameToCellAddresses =
      buildSpeciesCommonNameToCellAddresses(yearlyRoadmap.monthlyBreakdown);

    expect(speciesCommonNameToCellAddresses).toMatchSnapshot();
  });
});
