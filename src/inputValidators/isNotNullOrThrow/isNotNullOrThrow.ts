export default function isNotNullOrThrow(value: any) {
  if (value === null) {
    throw new Error('Null was received when a non-null object was expected.');
  }

  return true;
}
