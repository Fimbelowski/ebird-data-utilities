import isNonNanNumberOrThrow from '../isNotNanOrThrow/isNotNanOrThrow';

export default function isBoundedNumberOrThrow(
  value: number,
  lowerBound: number,
  upperBound: number,
) {
  isNonNanNumberOrThrow(value);
  isNonNanNumberOrThrow(lowerBound);
  isNonNanNumberOrThrow(upperBound);

  if (lowerBound > upperBound) {
    throw new Error(
      `Lower bound ${lowerBound} cannot be greater than upper bound ${upperBound}`,
    );
  }

  if (value < lowerBound || value > upperBound) {
    throw new Error(
      `Value ${value} must be greater than or equal to lower bound ${lowerBound} and less than or equal to upper bound ${upperBound}`,
    );
  }

  return true;
}
