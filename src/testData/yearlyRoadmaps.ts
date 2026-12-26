import buildYearlyRoadmap from '../components/YearlyRoadmap/buildYearlyRoadmap';
import {
  exampleErieCountyBarchart,
  exampleNewYorkStateBarchart,
  exampleSuffolkCountyBarchart,
} from './barcharts/barcharts';
import { exampleYearlyRoadmapArgumentsMinusBarchart } from './yearlyRoadmapOptions';

export const exampleErieCountyYearlyRoadmap = buildYearlyRoadmap({
  ...exampleYearlyRoadmapArgumentsMinusBarchart,
  barchart: exampleErieCountyBarchart,
});

export const exampleSuffolkCountyYearlyRoadmap = buildYearlyRoadmap({
  ...exampleYearlyRoadmapArgumentsMinusBarchart,
  barchart: exampleSuffolkCountyBarchart,
});

export const exampleNewYorkStateYearlyRoadmap = buildYearlyRoadmap({
  ...exampleYearlyRoadmapArgumentsMinusBarchart,
  barchart: exampleNewYorkStateBarchart,
});
