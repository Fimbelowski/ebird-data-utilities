import type Barchart from '../parseBarchart/types';

export default function cloneBarchart(barchart: Barchart): Barchart {
  const { numTaxa, sampleSizes } = barchart;

  const clonedBarchart: Barchart = {
    numTaxa,
    sampleSizes: [...sampleSizes],
    taxonToFrequencies: new Map(),
  };

  barchart.taxonToFrequencies.forEach((value, key) => {
    clonedBarchart.taxonToFrequencies.set(key, [...value]);
  });

  return clonedBarchart;
}
