import isArrayWithExactLengthOrThrow from '../isArrayWithExactLengthOrThrow/isArrayWithExactLengthOrThrow';
import isBoundedNumberOrThrow from '../isBoundedNumberOrThrow/isBoundedNumberOrThrow';
import isSafeIntegerOrThrow from '../isSafeIntegerOrThrow/isSafeIntegerOrThrow';

export const EXPECTED_LENGTH = 48;
const MIN_SAMPLE_SIZE = 0;
const MAX_SAMPLE_SIZE = Number.MAX_SAFE_INTEGER;

export default function isValidSampleSizesOrThrow(sampleSizes: number[]) {
  isArrayWithExactLengthOrThrow(sampleSizes, EXPECTED_LENGTH);

  sampleSizes.forEach((sampleSize) => {
    isBoundedNumberOrThrow(sampleSize, MIN_SAMPLE_SIZE, MAX_SAMPLE_SIZE);
    isSafeIntegerOrThrow(sampleSize);
  });
}
