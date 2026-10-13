import type Barchart from '../parseBarchart/types';
import type { YearlyRoadmap } from './types';

export default function buildYearlyRoadmap(barchart: Barchart): YearlyRoadmap {
  return [[], [], [], [], [], [], [], [], [], [], [], []];
}
