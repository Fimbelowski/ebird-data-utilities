export default function isArrayWithExactLengthOrThrow<T>(
  value: Array<T>,
  length: number,
) {
  if (value.length !== length) {
    throw new Error(`Value "${value}" does not have length of ${length}`);
  }

  return true;
}
