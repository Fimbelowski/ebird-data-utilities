import { describe, expect, it } from 'vitest';

import exampleData from './testData/example.txt?raw';
import parseBarchart from './parseBarchart';

describe('parseBarchart', () => {
  it('throws when a non-string argument is passed', () => {
    // @ts-ignore
    expect(() => parseBarchart(0)).toThrow();
  });

  it('throws when an empty string argument is passed', () => {
    expect(() => parseBarchart('')).toThrow();
  });

  it('returns an object with a numTaxa of 1', () => {
    expect(parseBarchart(exampleData)).toMatchObject({
      numTaxa: 1,
    });
  });

  it('returns an object with sampleSizes (that are not NaN)', () => {
    expect(parseBarchart(exampleData)).toMatchObject({
      sampleSizes: [
        3963, 2841, 2703, 3340, 2420, 3490, 5519, 2819, 3157, 3545, 3665, 5314,
        4583, 5139, 4684, 7535, 7390, 7680, 5942, 6063, 3181, 2955, 2909, 3298,
        2611, 2296, 2308, 3607, 2453, 2468, 2466, 3844, 2908, 2872, 2376, 2945,
        2371, 2899, 2034, 2897, 2103, 2123, 1984, 2734, 1765, 1801, 1995, 3539,
      ],
    });
  });

  it('returns an object with taxonToFrequencies', () => {
    expect(parseBarchart(exampleData)).toHaveProperty('taxonToFrequencies');
  });

  it('matches the existing snapshot', () => {
    expect(parseBarchart(exampleData)).toMatchSnapshot();
  });
});
