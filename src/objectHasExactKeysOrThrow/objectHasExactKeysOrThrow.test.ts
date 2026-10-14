import { describe, expect, it } from 'vitest';

import objectHasExactKeysOrThrow from './objectHasExactKeysOrThrow';

const EXAMPLE_OBJECT = {
  a: 'apple',
  b: 'banana',
  c: 'clementine',
};

describe('objectHasExactKeysOrThrow', () => {
  it('throws if the object argument receives a non-object value', () => {
    // @ts-ignore
    expect(() => objectHasExactKeysOrThrow('apple', [])).toThrow();
  });

  it('throws if the object argument receives null', () => {
    // @ts-ignore
    expect(() => objectHasExactKeysOrThrow(null, [])).toThrow();
  });

  it('returns true if the object has exactly the keys specified', () => {
    expect(objectHasExactKeysOrThrow(EXAMPLE_OBJECT, ['a', 'b', 'c'])).toBe(
      true,
    );
  });

  it('returns true when passed an empty object and no keys', () => {
    expect(objectHasExactKeysOrThrow({}, [])).toBe(true);
  });

  it('throws if the object is missing any keys', () => {
    expect(() =>
      objectHasExactKeysOrThrow(EXAMPLE_OBJECT, ['a', 'b', 'c', 'd']),
    ).toThrow();

    expect(() => objectHasExactKeysOrThrow({}, ['a'])).toThrow();
  });

  it('throws if the object has extra keys', () => {
    expect(() =>
      objectHasExactKeysOrThrow({ ...EXAMPLE_OBJECT, d: 'durian' }, [
        'a',
        'b',
        'c',
      ]),
    ).toThrow();

    expect(() => objectHasExactKeysOrThrow(EXAMPLE_OBJECT, [])).toThrow();
  });
});
