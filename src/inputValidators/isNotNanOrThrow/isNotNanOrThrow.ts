export default function isNotNanOrThrow(value: any) {
  if (Number.isNaN(value)) {
    throw new Error('NaN received when a non-NaN number was expected.');
  }

  return true;
}
