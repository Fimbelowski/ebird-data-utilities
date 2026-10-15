const LENGTH_KEY = 'length';

export default function isArrayWithExactLengthOrThrow<T>(
  value: Array<T>,
  length: number,
) {
  if (!Object.hasOwn(value, LENGTH_KEY)) {
    throw new Error(
      'Value does not have property "length" where it was expected.',
    );
  } else if (value.length !== length) {
    throw new Error(`Value "${value}" does not have length of ${length}`);
  }

  return true;
}
