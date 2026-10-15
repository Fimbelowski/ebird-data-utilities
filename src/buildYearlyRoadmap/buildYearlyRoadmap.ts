import cloneBarchart from '../cloneBarchart/cloneBarchart';
import type Barchart from '../parseBarchart/types';
import isBarchartOrThrow from '../inputValidators/isBarchartOrThrow/isBarchartOrThrow';
import isNotNanOrThrow from '../inputValidators/isNotNanOrThrow/isNotNanOrThrow';
import parseRawEbirdTaxonomy from '../ebirdTaxonomy/parseRawEbirdTaxonomy';
import rawEbirdTaxonomy from '../ebirdTaxonomy/rawEbirdTaxonomy.txt?raw';
import type { YearlyRoadmap } from './types';

export interface Options {
  minimumFrequencyThreshold: number;
  minimumWeeksPerMonthAtThreshold: number;
}

export default function buildYearlyRoadmap(
  barchart: Barchart,
  options: Options,
): YearlyRoadmap {
  isBarchartOrThrow(barchart);
  isNotNanOrThrow(options.minimumFrequencyThreshold);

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
