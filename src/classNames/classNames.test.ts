import { describe, expect, it } from 'vitest';

import classNames from './classNames';

describe('classNames', () => {
  it('returns the correct class names when passed a string', () => {
    expect(classNames('m-4 p-4')).toBe('m-4 p-4');
  });

  it('returns the correct class names when passed multiple strings', () => {
    expect(classNames('m-4', 'p-4')).toBe('m-4 p-4');
  });

  it('returns the correct class names when passed an object', () => {
    expect(
      classNames({
        'm-4': true,
        'mb-2': false,
        'p-4': true,
      }),
    ).toBe('m-4 p-4');
  });

  it('returns the correct class names when passed a mix of strings and object', () => {
    expect(classNames('m-4', { 'bg-red-400': false, 'p-4': true })).toBe(
      'm-4 p-4',
    );
  });
});
