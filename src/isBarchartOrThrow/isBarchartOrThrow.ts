import isNonNullObjectOrThrow from '../isNonNullObjectOrThrow/isNonNullObjectOrThrow';
import objectHasExactKeysOrThrow from '../objectHasExactKeysOrThrow/objectHasExactKeysOrThrow';

const BARCHART_KEYS = ['numTaxa', 'sampleSizes', 'taxonToFrequencies'];

export default function isBarchartOrThrow(value: any) {
  isNonNullObjectOrThrow(value);
  objectHasExactKeysOrThrow(value, BARCHART_KEYS);

  return true;
}
