import { describe, expect, it } from 'vitest';

import { buildSpeciesCommonNameToCellAddresses } from '../buildSpeciesCommonNameToCellAddresses';
import { buildYearlyRoadmap } from '../../buildYearlyRoadmap';
import { EbirdTaxonomy } from '../../../YearlyRoadmapNew/EbirdTaxonomy/EbirdTaxonomy';
import erieCountyBarchart from '../../__tests__/testData/erieCountyBarchart.txt?raw';
import { parseBarchart } from '../../../YearlyRoadmapNew/parseBarchart/parseBarchart';
import rawEbirdTaxonomy from '../../../YearlyRoadmapNew/EbirdTaxonomy/rawEbirdTaxonomy.txt?raw';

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
