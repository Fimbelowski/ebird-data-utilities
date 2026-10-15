import isArrayWithExactLengthOrThrow from '../isArrayWithExactLengthOrThrow/isArrayWithExactLengthOrThrow';
import isBoundedNumberOrThrow from '../isBoundedNumberOrThrow/isBoundedNumberOrThrow';

export const EXPECTED_LENGTH = 48;
const MIN_SAMPLE_SIZE = 0;
const MAX_SAMPLE_SIZE = Number.MAX_SAFE_INTEGER;

export default function isValidSampleSizesOrThrow(value: number[]) {
  isArrayWithExactLengthOrThrow(value, EXPECTED_LENGTH);

  value.forEach((element) => {
    isBoundedNumberOrThrow(element, MIN_SAMPLE_SIZE, MAX_SAMPLE_SIZE);
  });
}
