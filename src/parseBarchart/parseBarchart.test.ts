import fs from 'fs';
import { describe, expect, it } from 'vitest';

import parseBarchart from './parseBarchart';

const EXAMPLE_DATA_PATH = './src/parseBarchart/testData/example.txt';

describe('parseBarchart', () => {
  const exampleData = fs.readFileSync(EXAMPLE_DATA_PATH, {
    encoding: 'utf-8',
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
