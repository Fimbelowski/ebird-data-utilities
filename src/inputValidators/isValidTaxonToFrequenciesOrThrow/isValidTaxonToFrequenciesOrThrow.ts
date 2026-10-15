import isArrayWithExactLengthOrThrow from '../isArrayWithExactLengthOrThrow/isArrayWithExactLengthOrThrow';
import isBoundedNumberOrThrow from '../isBoundedNumberOrThrow/isBoundedNumberOrThrow';
import isNonEmptyStringOrThrow from '../isNonEmptyStringOrThrow/isNonEmptyStringOrThrow';
import isNotNanOrThrow from '../isNotNanOrThrow/isNotNanOrThrow';
import { WEEKS_PER_YEAR } from '../../constants';

export default function isValidTaxonToFrequenciesOrThrow(
  taxonToFrequencies: Map<string, number[]>,
) {
  taxonToFrequencies.forEach((frequencies, taxon) => {
    isNonEmptyStringOrThrow(taxon);
    isArrayWithExactLengthOrThrow(frequencies, WEEKS_PER_YEAR);

    frequencies.forEach((frequency) => {
      isNotNanOrThrow(frequency);
      isBoundedNumberOrThrow(frequency, 0, 1);
    });
  });

  return true;
}
