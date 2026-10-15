import { describe, expect, it } from 'vitest';

import cloneBarchart from './cloneBarchart';
import parseBarchart from '../parseBarchart/parseBarchart';
import rawBarchart from '../parseBarchart/testData/example.txt?raw';

describe('cloneBarchart', () => {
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
