import cloneBarchart from '../cloneBarchart/cloneBarchart';
import type Barchart from '../parseBarchart/types';
import isBarchartOrThrow from '../inputValidators/isBarchartOrThrow/isBarchartOrThrow';
import isNonNanNumberOrThrow from '../inputValidators/isNotNanOrThrow/isNotNanOrThrow';
import objectHasExactKeysOrThrow from '../inputValidators/objectHasExactKeysOrThrow/objectHasExactKeysOrThrow';
import parseRawEbirdTaxonomy from '../ebirdTaxonomy/parseRawEbirdTaxonomy';
import rawEbirdTaxonomy from '../ebirdTaxonomy/rawEbirdTaxonomy.txt?raw';
import type { YearlyRoadmap } from './types';

export interface Options {
  minimumFrequencyThreshold: number;
  minimumWeeksPerMonthAtThreshold: number;
}

const OPTIONS_KEYS: (keyof Options)[] = [
  'minimumFrequencyThreshold',
  'minimumWeeksPerMonthAtThreshold',
];

export default function buildYearlyRoadmap(
  barchart: Barchart,
  options: Options,
): YearlyRoadmap {
  isBarchartOrThrow(barchart);
  objectHasExactKeysOrThrow(options, OPTIONS_KEYS);
  isNonNanNumberOrThrow(options.minimumFrequencyThreshold);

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
