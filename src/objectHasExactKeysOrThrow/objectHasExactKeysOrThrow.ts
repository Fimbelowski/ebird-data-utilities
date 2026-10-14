import isNonNullObjectOrThrow from '../isNonNullObjectOrThrow/isNonNullObjectOrThrow';

export default function objectHasExactKeysOrThrow(
  object: Object,
  keys: string[],
) {
  isNonNullObjectOrThrow(object);

  const objectKeysAsSet = new Set(Object.keys(object));
  const providedKeysAsSet = new Set(keys);

  const missingKeys = providedKeysAsSet.difference(objectKeysAsSet);
  const extraKeys = objectKeysAsSet.difference(providedKeysAsSet);

  if (missingKeys.size > 0) {
    throw new Error(`Object is missing keys: ${missingKeys.values()}`);
  } else if (extraKeys.size > 0) {
    throw new Error(`Object has unrecognized keys: ${extraKeys.values()}`);
  }

  return true;
}
