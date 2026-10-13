import { describe, expect, it } from 'vitest';

import isTypeOrThrow from './isTypeOrThrow';

describe('isTypeOrThrow', () => {
  it('throws when the type argument received a non-string value', () => {
    // @ts-ignore
    expect(() => isTypeOrThrow('', 0)).toThrow('received non-string value');
  });

  it('throws when the type argument does not match any existing type', () => {
    // @ts-ignore
    expect(() => isTypeOrThrow('', 'apple')).toThrow('Unknown type');
  });

  it('returns true when type matches the type of the provided value', () => {
    expect(isTypeOrThrow(BigInt(9007199254740991), 'bigint')).toBe(true);
    expect(isTypeOrThrow(true, 'boolean')).toBe(true);
    expect(isTypeOrThrow(1, 'number')).toBe(true);
    expect(isTypeOrThrow({}, 'object')).toBe(true);
    expect(isTypeOrThrow('apple', 'string')).toBe(true);
    expect(isTypeOrThrow(Symbol(), 'symbol')).toBe(true);
    expect(isTypeOrThrow(undefined, 'undefined')).toBe(true);
  });

  it('throws when type does not match the type of the provided value', () => {
    expect(() => isTypeOrThrow(0, 'bigint')).toThrow('is not of type');
    expect(() => isTypeOrThrow('apple', 'boolean')).toThrow('is not of type');
    expect(() => isTypeOrThrow(BigInt(9007199254740991), 'number')).toThrow(
      'is not of type',
    );
    expect(() => isTypeOrThrow(false, 'object')).toThrow('is not of type');
    expect(() => isTypeOrThrow(Symbol(), 'string')).toThrow('is not of type');
    expect(() => isTypeOrThrow({}, 'symbol')).toThrow('is not of type');
  });
});
