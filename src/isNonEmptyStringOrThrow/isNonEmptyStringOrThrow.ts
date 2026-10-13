import isTypeOrThrow from '../isTypeOrThrow/isTypeOrThrow';

export default function isNonEmptyStringOrThrow(value: string) {
  isTypeOrThrow(value, 'string');

  if (value !== '') {
    return true;
  } else {
    throw new Error(
      'Empty string received where a non-empty string was expected.',
    );
  }
}
