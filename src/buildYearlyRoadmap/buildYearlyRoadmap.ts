import cloneBarchart from '../cloneBarchart/cloneBarchart';
import isBarchartOrThrow from '../isBarchartOrThrow/isBarchartOrThrow';
import type Barchart from '../parseBarchart/types';
import parseRawEbirdTaxonomy from '../ebirdTaxonomy/parseRawEbirdTaxonomy';
import rawEbirdTaxonomy from '../ebirdTaxonomy/rawEbirdTaxonomy.txt?raw';
import type { YearlyRoadmap } from './types';

interface Options {
  minimumFrequencyThreshold: number;
  minimumWeeksPerMonthAtThreshold: number;
}

export default function buildYearlyRoadmap(
  barchart: Barchart,
  options: Options,
): YearlyRoadmap {
  isBarchartOrThrow(barchart);

  const modifiedBarchart = cloneBarchart(barchart);
  const parsedEbirdTaxonomy = parseRawEbirdTaxonomy(rawEbirdTaxonomy);
  modifiedBarchart.taxonToFrequencies.forEach((value, key) => {
    const taxon = parsedEbirdTaxonomy.get(key);

    if (taxon === undefined) {
      throw new Error(`Unrecognized taxon "${key}"`);
    }

    if (taxon.category !== 'species') {
      modifiedBarchart.taxonToFrequencies.delete(key);
    }
  });

  console.log(modifiedBarchart.taxonToFrequencies);

  return [[], [], [], [], [], [], [], [], [], [], [], []];
}
