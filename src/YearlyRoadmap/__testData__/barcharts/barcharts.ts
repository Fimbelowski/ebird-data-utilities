import erieCountyBarchartRaw from './erieCountyBarchart.txt?raw';
import newYorkStateBarchartRaw from './newYorkStateBarchart.txt?raw';
import { parseBarchart } from '../../parseBarchart/parseBarchart';
import suffolkCountyBarchartRaw from './suffolkCountyBarchart.txt?raw';

export const exampleErieCountyBarchart = parseBarchart(erieCountyBarchartRaw);

export const exampleNewYorkStateBarchart = parseBarchart(
  newYorkStateBarchartRaw,
);

export const exampleSuffolkCountyBarchart = parseBarchart(
  suffolkCountyBarchartRaw,
);
