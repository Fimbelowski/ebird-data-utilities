import { describe, expect, it } from 'vitest';

import isInstanceOfOrThrow from './isInstanceOfOrThrow';

describe('isInstanceOfOrThrow', () => {
  it('throws if the constructor argument is not a function', () => {
    // @ts-ignore
    expect(() => isInstanceOfOrThrow([], 0));

    // @ts-ignore
    expect(() => isInstanceOfOrThrow([], false));

    // @ts-ignore
    expect(() => isInstanceOfOrThrow([], {}));

    // @ts-ignore
    expect(() => isInstanceOfOrThrow([], new Map()));
  });
});
