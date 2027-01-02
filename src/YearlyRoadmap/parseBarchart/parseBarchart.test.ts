import { describe, expect, it } from 'vitest';

import exampleData from './__testData__/example.txt?raw';
import { parseBarchart } from './parseBarchart';

describe('parseBarchart', () => {
  it('throws when an empty string argument is passed', () => {
    expect(() => parseBarchart('')).toThrow();
  });

  it('matches the existing snapshot', () => {
    expect(parseBarchart(exampleData)).toMatchSnapshot();
  });
});
