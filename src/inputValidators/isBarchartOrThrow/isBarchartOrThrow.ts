import type Barchart from '../../parseBarchart/types';
import isNotNullOrThrow from '../isNotNullOrThrow/isNotNullOrThrow';
import objectHasExactKeysOrThrow from '../objectHasExactKeysOrThrow/objectHasExactKeysOrThrow';

const BARCHART_KEYS = ['numTaxa', 'sampleSizes', 'taxonToFrequencies'];

export default function isBarchartOrThrow(value: Barchart) {
  isNotNullOrThrow(value);
  objectHasExactKeysOrThrow(value, BARCHART_KEYS);

  return true;
}
