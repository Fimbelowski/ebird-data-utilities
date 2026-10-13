type typeofType =
  | 'bigint'
  | 'boolean'
  | 'function'
  | 'number'
  | 'object'
  | 'string'
  | 'symbol'
  | 'undefined';

const TYPEOF_TYPES: typeofType[] = [
  'bigint',
  'boolean',
  'function',
  'number',
  'object',
  'string',
  'symbol',
  'undefined',
];

export default function isTypeOrThrow(
  value: any,
  type: typeofType,
  isRecursiveCall = false,
) {
  if (!isRecursiveCall) {
    isTypeOrThrow(type, 'string', true);
  }

  if (!TYPEOF_TYPES.includes(type)) {
    throw new Error(`Unknown type "${type}"`);
  }

  if (typeof value === type) {
    return true;
  } else if (isRecursiveCall) {
    throw new Error(
      `Argument "type" received non-string value "${value?.toString() ?? value}"`,
    );
  } else {
    throw new Error(
      `Value "${value?.toString() ?? value}" is not of type "${type}"`,
    );
  }
}
