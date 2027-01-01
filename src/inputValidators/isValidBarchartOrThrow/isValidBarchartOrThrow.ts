import type Barchart from '../../parseBarchart/types';
import { isArrayWithExactLengthOrThrow } from '../isArrayWithExactLengthOrThrow/isArrayWithExactLengthOrThrow';
import { isBoundedNumberOrThrow } from '../isBoundedNumberOrThrow/isBoundedNumberOrThrow';
import { isNonEmptyStringOrThrow } from '../isNonEmptyStringOrThrow/isNonEmptyStringOrThrow';
import { isNotNanOrThrow } from '../isNotNanOrThrow/isNotNanOrThrow';
import { isSafeIntegerOrThrow } from '../isSafeIntegerOrThrow/isSafeIntegerOrThrow';
import { NUM_WEEKS_PER_YEAR } from '../../constants';

const MIN_SAMPLE_SIZE = 0;
const MAX_SAMPLE_SIZE = Number.MAX_SAFE_INTEGER;

export default function isValidBarchartOrThrow({
  numTaxa,
  sampleSizes,
  taxonToFrequencies,
}: Barchart) {
  isNotNanOrThrow(numTaxa);
  isBoundedNumberOrThrow(numTaxa, 0, Number.MAX_SAFE_INTEGER);
  isSafeIntegerOrThrow(numTaxa);

  isArrayWithExactLengthOrThrow(sampleSizes, NUM_WEEKS_PER_YEAR);
  sampleSizes.forEach((sampleSize) => {
    isBoundedNumberOrThrow(sampleSize, MIN_SAMPLE_SIZE, MAX_SAMPLE_SIZE);
    isSafeIntegerOrThrow(sampleSize);
  });

  taxonToFrequencies.forEach((frequencies, taxon) => {
    isNonEmptyStringOrThrow(taxon);
    isArrayWithExactLengthOrThrow(frequencies, NUM_WEEKS_PER_YEAR);

    frequencies.forEach((frequency) => {
      isNotNanOrThrow(frequency);
      isBoundedNumberOrThrow(frequency, 0, 1);
    });
  });

  return true;
}
