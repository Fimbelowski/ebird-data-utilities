import isTypeOrThrow from '../isTypeOrThrow/isTypeOrThrow';

export default function isNonNullObjectOrThrow(value: any) {
  isTypeOrThrow(value, 'object');

  if (value === null) {
    throw new Error('Null was received when a non-null object was expected.');
  }

  return true;
}
