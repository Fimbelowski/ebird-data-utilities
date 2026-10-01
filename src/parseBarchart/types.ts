export default interface Barchart {
  numTaxa: number;
  sampleSizes: number[];
  taxonToFrequencies: Map<string, number[]>;
}
