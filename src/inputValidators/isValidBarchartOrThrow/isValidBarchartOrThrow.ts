import type Barchart from '../../parseBarchart/types';
import isBoundedNumberOrThrow from '../isBoundedNumberOrThrow/isBoundedNumberOrThrow';
import isNotNanOrThrow from '../isNotNanOrThrow/isNotNanOrThrow';
import isSafeIntegerOrThrow from '../isSafeIntegerOrThrow/isSafeIntegerOrThrow';
import isValidSampleSizesOrThrow from '../isValidSampleSizesOrThrow/isValidSampleSizesOrThrow';
import isValidTaxonToFrequenciesOrThrow from '../isValidTaxonToFrequenciesOrThrow/isValidTaxonToFrequenciesOrThrow';

export default function isValidBarchartOrThrow({
  numTaxa,
  sampleSizes,
  taxonToFrequencies,
}: Barchart) {
  isNotNanOrThrow(numTaxa);
  isBoundedNumberOrThrow(numTaxa, 0, Number.MAX_SAFE_INTEGER);
  isSafeIntegerOrThrow(numTaxa);

  isValidSampleSizesOrThrow(sampleSizes);

  isValidTaxonToFrequenciesOrThrow(taxonToFrequencies);

  return true;
}
