export default function isNonEmptyStringOrThrow(value: string) {
  if (value === '') {
    throw new Error(
      'Empty string received where a non-empty string was expected.',
    );
  }

  return true;
}
