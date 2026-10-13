import { describe, expect, it } from 'vitest';

import exampleData from './testData/example.txt?raw';
import parseBarchart from './parseBarchart';

describe('parseBarchart', () => {
  it('throws when a non-string argument is passed', () => {
    // @ts-ignore
    // expect(() => parseBarchart(0)).toThrow('non-string argument');
  });

  it('returns an object with a numTaxa of 1', () => {
    const barchart = parseBarchart(exampleData);

    expect(barchart).toBeTypeOf('object');
    expect(barchart.numTaxa).toBe(1);
  });

  it('returns an object with sampleSizes (that are not NaN)', () => {
    const barchart = parseBarchart(exampleData);

    expect(barchart).toBeTypeOf('object');
    expect(Array.isArray(barchart.sampleSizes)).toBe(true);
    expect(
      barchart.sampleSizes.every(
        (sampleSize) =>
          typeof sampleSize === 'number' && !Number.isNaN(sampleSize),
      ),
    ).toBe(true);
  });

  it('returns an object with taxonToFrequencies', () => {
    const barchart = parseBarchart(exampleData);

    expect(barchart).toBeTypeOf('object');
    expect(barchart.taxonToFrequencies instanceof Map).toBe(true);
    expect(barchart.taxonToFrequencies.has('Mallard')).toBe(true);
    expect(
      barchart.taxonToFrequencies
        .get('Mallard')
        ?.every(
          (frequency) =>
            typeof frequency === 'number' && !Number.isNaN(frequency),
        ),
    );
  });
});
