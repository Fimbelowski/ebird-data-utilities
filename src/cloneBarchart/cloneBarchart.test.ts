import { describe, expect, it } from 'vitest';

import cloneBarchart from './cloneBarchart';
import parseBarchart from '../parseBarchart/parseBarchart';
import rawBarchart from '../parseBarchart/testData/example.txt?raw';

describe('cloneBarchart', () => {
  it('throws if a non-object value is passed in', () => {
    // @ts-ignore
    expect(() => cloneBarchart('apple')).toThrow();
  });

  it('throws if null is passed in', () => {
    // @ts-ignore
    expect(() => cloneBarchart(null)).toThrow();
  });

  it('throws if an object with missing keys is passed in', () => {
    expect(() =>
      // @ts-ignore
      cloneBarchart({
        numTaxa: 0,
        sampleSizes: [],
      }),
    ).toThrow();
  });

  it('throws if an object with extra keys is passed in', () => {
    expect(() =>
      cloneBarchart({
        // @ts-ignore
        foo: 'bar',
        numTaxa: 0,
        sampleSizes: [],
        taxonToFrequencies: new Map(),
      }),
    ).toThrow();
  });

  it('returns a barchart that is distinct from the original', () => {
    const parsedBarchart = parseBarchart(rawBarchart);
    const clonedBarchart = cloneBarchart(parsedBarchart);

    expect(clonedBarchart).not.toBe(parsedBarchart);
  });

  it('returns a barchart that is identical to the original', () => {
    const parsedBarchart = parseBarchart(rawBarchart);
    const clonedBarchart = cloneBarchart(parsedBarchart);

    expect(clonedBarchart).toStrictEqual(parsedBarchart);
  });

  it('does not modify the original barchart', () => {
    const parsedBarchart = parseBarchart(rawBarchart);
    const clonedBarchart = cloneBarchart(parsedBarchart);

    expect(clonedBarchart).toStrictEqual(parseBarchart(rawBarchart));
  });
});
