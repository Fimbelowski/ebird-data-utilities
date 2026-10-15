import type Barchart from '../../parseBarchart/types';
import isNotNullOrThrow from '../isNotNullOrThrow/isNotNullOrThrow';

export default function isBarchartOrThrow(value: Barchart) {
  isNotNullOrThrow(value);

  return true;
}
