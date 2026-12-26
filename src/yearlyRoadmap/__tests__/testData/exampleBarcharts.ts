import type { Arguments as YearlyRoadmapArguments } from '../../../components/YearlyRoadmap/buildYearlyRoadmap';
import buildYearlyRoadmap from '../../../components/YearlyRoadmap/buildYearlyRoadmap';
import EbirdTaxonomy from '../../../ebirdTaxonomy/EbirdTaxonomy';
import erieCountyBarchartRaw from './erieCountyBarchart.txt?raw';
import newYorkStateBarchartRaw from './newYorkStateBarchart.txt?raw';
import parseBarchart from '../../../parseBarchart/parseBarchart';
import suffolkCountyBarchartRaw from './suffolkCountyBarchart.txt?raw';

const ebirdTaxonomy = new EbirdTaxonomy();

const partialArguments: Omit<YearlyRoadmapArguments, 'barchart'> = {
  ebirdTaxonomy,
  excludedSpeciesCommonNames: new Set(),
  minimumFrequencyThreshold: 0.05,
  minimumWeeksPerMonthAtOrAboveThreshold: 3,
  topNMonths: 2,
};

const erieCountyBarchart = parseBarchart(erieCountyBarchartRaw);
const suffolkCountyBarchart = parseBarchart(suffolkCountyBarchartRaw);
const newYorkStateBarchart = parseBarchart(newYorkStateBarchartRaw);

export const erieCountyYearlyRoadmap = buildYearlyRoadmap({
  ...partialArguments,
  barchart: erieCountyBarchart,
});

export const suffolkCountyYearlyRoadmap = buildYearlyRoadmap({
  ...partialArguments,
  barchart: suffolkCountyBarchart,
});

export const newYorkStateYearlyRoadmap = buildYearlyRoadmap({
  ...partialArguments,
  barchart: newYorkStateBarchart,
});
