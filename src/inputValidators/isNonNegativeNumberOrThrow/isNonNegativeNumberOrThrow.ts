export default function isNonNegativeNumberOrThrow(value: number) {
  if (value < 0) {
    throw new Error(
      `Negative value ${value} received where a non-negative value was expected.`,
    );
  }

  return true;
}
